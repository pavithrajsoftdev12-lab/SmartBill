import { Component, OnInit } from '@angular/core';
import { ConfigService } from '../../core/services/config.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-online-key',
  templateUrl: './online-key.component.html',
  styleUrls: ['./online-key.component.scss']
})
export class OnlineKeyComponent implements OnInit {

  constructor(private modalService: NgbModal,private configService: ConfigService) { }

  online;
  ngOnInit(): void {
this.fetchData();
  }

  private fetchData() {
    this.configService.getConfig().subscribe(data => {
      this.online = data.online;
    });
  }

  ordersById:any;
  openModal(content: any,data) {
    this.ordersById=data
    this.modalService.open(content, { centered: true });
  }
 
}
