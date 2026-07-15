import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MachineService {
  private machineNameSubject: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public machineName$: Observable<string> = this.machineNameSubject.asObservable();

  constructor() { }

  setMachineName(name: string): void {
    this.machineNameSubject.next(name);
  }

  getMachineName(): string {
    return this.machineNameSubject.value;
  }
}

