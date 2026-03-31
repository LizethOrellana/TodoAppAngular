import * as signalR from '@microsoft/signalr';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SignalRService {

    private hubConnection!: signalR.HubConnection;

    startConnection() {
        this.hubConnection = new signalR.HubConnectionBuilder()
            .withUrl('http://localhost:5205/taskHub')
            .withAutomaticReconnect()
            .build();

        this.hubConnection.start()
            .then(() => console.log('Conectado a SignalR'))
            .catch(err => console.error(err));
    }

    onTaskCreated(callback: (task: any) => void) {
        this.hubConnection.on('taskCreated', callback);
    }

    onTaskUpdated(callback: (task: any) => void) {
        this.hubConnection.on('taskUpdated', callback);
    }

    onTaskDeleted(callback: (id: number) => void) {
        this.hubConnection.on('taskDeleted', callback);
    }
}