import { Component, OnInit } from '@angular/core';
import { ConfigService } from '../../core/services/config.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-offline-key',
  templateUrl: './offline-key.component.html',
  styleUrls: ['./offline-key.component.scss']
})
export class OfflineKeyComponent implements OnInit {

  constructor(private modalService: NgbModal,private configService: ConfigService) { }

  offline;
  ngOnInit(): void {
this.fetchData();
  }

  private fetchData() {
    this.configService.getConfig().subscribe(data => {
      this.offline = data.offline;
    });
  }

  ordersById:any;
  openModal(content: any,data) {
    this.ordersById=data
    this.modalService.open(content, { centered: true });
  }
 
}
