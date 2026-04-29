import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GroupService } from '../../services/group';

@Component({
  selector: 'app-groups',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './groups.html',
  styleUrl: './groups.css'
})
export class GroupsComponent implements OnInit {

  groups: any[] = [];
  newGroup = { name: '', year: 0 };
  isEditing = false;
  editId: number = 0;

  constructor(private groupService: GroupService) {}

  ngOnInit() {
    this.loadGroups();
  }

  loadGroups() {
    this.groupService.getAll().subscribe(data => this.groups = data);
  }

  save() {
    if (this.isEditing) {
      this.groupService.update(this.editId, this.newGroup).subscribe(() => {
        this.loadGroups();
        this.reset();
      });
    } else {
      this.groupService.save(this.newGroup).subscribe(() => {
        this.loadGroups();
        this.reset();
      });
    }
  }

  edit(group: any) {
    this.newGroup = { ...group };
    this.isEditing = true;
    this.editId = group.id;
  }

  delete(id: number) {
    this.groupService.delete(id).subscribe(() => this.loadGroups());
  }

  reset() {
    this.newGroup = { name: '', year: 0 };
    this.isEditing = false;
    this.editId = 0;
  }
}
