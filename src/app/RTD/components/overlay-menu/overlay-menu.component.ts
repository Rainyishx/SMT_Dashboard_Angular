import {Component, EventEmitter, NgZone, OnInit, Output} from '@angular/core';
import {TileLayoutItemComponent, TileLayoutReorderEvent} from '@progress/kendo-angular-layout';
import { config } from '@dis/settings/sidebar.config';
import {Router} from '@angular/router';
import {animate, state, style, transition, trigger} from '@angular/animations';
import { environment } from '@dis/settings/environments/environment';
import { MachineService } from '@dis/services/machine/machine.service';
@Component({
  selector: 'app-overlay-menu',
  templateUrl: './overlay-menu.component.html',
  animations: [
    trigger('toggleOverlay', [
      state('collapsed, void', style({ display: 'none' })),
      state('expanded', style({ display: 'flex' })),
      transition('collapsed <=> expanded', [animate(200), animate(200)])
    ])
  ],
  styleUrls: ['./overlay-menu.component.scss']
})
export class OverlayMenuComponent implements OnInit {

  @Output() isShown = new EventEmitter();
  image_path = environment.image_path;
  sideBarItems;
  isPropagationStopped = false;
  isDrag = false;

  constructor(private router: Router, private ngZone: NgZone, private machineService: MachineService) {
    // Take first item from array
    // Drag navigation does not support group config[6]
    
    this.sideBarItems = config[6].items;

    this.sideBarItems.forEach((item, index) => {
      item.column = this.getCol(index);
      item.row = this.getRow(index);
    });

  }

  ngOnInit(): void {
  }

  public onDisableReorder(e: TileLayoutReorderEvent) {
    // prevent the default behavior
    console.log(e.newIndex)

    if (e.newIndex === 2) {
      console.log('dropped');

      this.ngZone.run(() => {

        console.log('E ' + e.newRow + ' ' + e.newCol + ' ' + e.newIndex);
        console.log('O ' + e.oldRow + ' ' + e.oldCol + ' ' + e.oldIndex);
        this.router.navigate([this.sideBarItems[e.oldIndex].link]);
        this.isShown.emit(true);
      });
      return;
    } else {
      // e.stopPropagation();
      e.preventDefault();
      this.isPropagationStopped = true;
    }


  }

  public onReorder(e: TileLayoutReorderEvent) {
    // prevent the default behavior
    e.preventDefault();

    if (e.newIndex === 8) {
      console.log('dropped');

      this.ngZone.run(() => {

       console.log('E ' + e.newRow + ' ' + e.newCol + ' ' + e.newIndex);
       console.log('O ' + e.oldRow + ' ' + e.oldCol + ' ' + e.oldIndex);
       this.router.navigate([this.sideBarItems[e.oldIndex].link]);
       this.isShown.emit(true);
     });
      return;
    }
    if ((e.newRow == 2 || e.newRow == 3) && (e.newCol == 2 || e.newCol == 3))
      return;
    // console.log(e);
    // console.log('E ' + e.item.col + ' ' + e.item.row + ' ' + e.newIndex);
    console.log('E ' + e.newRow + ' ' + e.newCol + ' ' + e.newIndex);
    // check whether the dragged item was dropped over another item
    const targetItem = e.items.filter((item: TileLayoutItemComponent) =>
      this.isOverlapping(e, item)
    )[0];

    if (targetItem) {
      e.item.col = e.newCol;
      e.item.row = e.newRow;
      console.log(targetItem.col + ' ' + targetItem.row);

      // swap the dragged and drop target items
      targetItem.col = e.oldCol;
      targetItem.row = e.oldRow;
    }
  }

  private isOverlapping(
    e: TileLayoutReorderEvent,
    item: TileLayoutItemComponent
  ): boolean {
    return item.col === e.newCol && item.row === e.newRow;
  }


  getRow(index) {
   // console.log("row")
    if (index > 1 ) {
      // console.log(index)
      // console.log(Math.ceil((index + 3) / 4))
      return Math.ceil((index + 3) / 4);
    }
    //console.log(Math.ceil((index + 1) / 4))
    return Math.ceil(( index + 1 ) / 4);
  }

  getCol(index){
    if(index == 2 || index == 4 || index == 6 ){
      return 1;
    }
    if(index == 3 ){
      return 2;
    }
    if(index == 5 || index == 7  ){
      return 4;
    }
    return ( index + 1 ) % 5;
    
  }

  click(index, $event): any {

    if(this.isPropagationStopped || this.isDrag) {
      this.isPropagationStopped = false;
      this.isDrag = false;
      return;
    }

    // Save machine name to service
    this.machineService.setMachineName(this.sideBarItems[index].name);
    
    this.router.navigate([this.sideBarItems[index].link]);
    this.isShown.emit(true);
  }

  setIsDrag($event) {
    this.isDrag = true;
    console.log('asdfasdfasdfasdf');
  }
}
