import { Injectable } from "@angular/core";
import { Subject, Observer, Observable } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class VibrationwebsocketService {
  constructor() { }

  private subject: Subject<MessageEvent>;
  private ws: any;
  public connect(url): Subject<MessageEvent> {
    if (!this.subject) {
      this.subject = this.create(url);
      console.log("Successfully connected:vib " + url);
    }
    return this.subject;
  }

  private create(url): Subject<MessageEvent> {
    this.ws = new WebSocket(url);

    let observable = Observable.create((obs: Observer<MessageEvent>) => {
      this.ws.onmessage = obs.next.bind(obs);
      this.ws.onerror = obs.error.bind(obs);
      this.ws.onclose = (event) => {
        console.log("WebSocket connection vib closed with code: " + event.code);
        // let interval = setTimeout(() => {
        //   window.location.reload();
        // }, 8000);
        obs.complete();
      };
      return () => this.ws.close();
      // this.ws.onclose = obs.complete.bind(obs);
      // return this.ws.close.bind(this.ws);
    });
    let observer = {
      next: (data: Object) => {
        //console.log("sdsdf"+this.ws.readyState);
        if (this.ws.readyState === WebSocket.OPEN) {
          //console.log("MSG"+JSON.stringify(data))
          // console.log(JSON.stringify(data));
          this.ws.send(JSON.stringify(data));
        }
        else {
          console.log("Check after diconnecting vib");
          console.log(this.ws.readyState);
          this.ws.send(JSON.stringify({ data: "pingvib" }));
        }
        //     // Set up ping interval
        // setInterval(() => {
        //   if (this.ws.readyState === WebSocket.OPEN) {
        //     this.ws.send(JSON.stringify( {data: "ping"}));
        //   }
        // }, 5000); // Send ping every 5 seconds
        // // Listen for pong responses (optional)   
        // this.ws.onmessage = (event) => {
        //   if (event.data === 'pong') {
        //     console.log('Received pong from server');
        //   }
        // };
      }
    };
    return Subject.create(observer, observable);
  }

  public close() {
    // console.log("sdfsdfsdfsfff090909")
    // console.log(this.ws.readyState)
    // console.log(WebSocket.OPEN)
    // Check if WebSocket is initialized and open
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      // Close WebSocket connection
      this.ws.close();
    }

    // Complete the subject to notify observers that the connection is closed
    if (this.subject) {
      this.subject.complete();
    }
    console.log("vib closed succesfully")
  }
}
