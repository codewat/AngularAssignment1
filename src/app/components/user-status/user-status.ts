import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserStatusService } from '../../services/user-status.service';

@Component({
  selector: 'app-user-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-status.html',
  styleUrls: ['./user-status.scss'],
})
export class UserStatus {
  constructor(private userStatusService: UserStatusService) {}

  // Getter avoids "used before initialization"
  get isOnline$() {
    return this.userStatusService.isOnline$;
  }

  toggle() {
    console.log('toggle clicked'); // ✅ debug line
    this.userStatusService.toggleStatus();
  }
}