import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student';
import { GroupService } from '../../services/group';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class StudentsComponent implements OnInit {

  students: any[] = [];
  groups: any[] = [];
  newStudent = { firstname: '', lastname: '', patronymic: '', group: { id: 0 } };
  isEditing = false;
  editId: number = 0;

  constructor(
    private studentService: StudentService,
    private groupService: GroupService
  ) {}

  ngOnInit() {
    this.loadStudents();
    this.loadGroups();
  }

  loadStudents() {
    this.studentService.getAll().subscribe(data => this.students = data);
  }

  loadGroups() {
    this.groupService.getAll().subscribe(data => this.groups = data);
  }

  save() {
    if (this.isEditing) {
      this.studentService.update(this.editId, this.newStudent).subscribe(() => {
        this.loadStudents();
        this.reset();
      });
    } else {
      this.studentService.save(this.newStudent).subscribe(() => {
        this.loadStudents();
        this.reset();
      });
    }
  }

  edit(student: any) {
    this.newStudent = { ...student, group: { id: student.group.id } };
    this.isEditing = true;
    this.editId = student.id;
  }

  delete(id: number) {
    this.studentService.delete(id).subscribe(() => this.loadStudents());
  }

  reset() {
    this.newStudent = { firstname: '', lastname: '', patronymic: '', group: { id: 0 } };
    this.isEditing = false;
    this.editId = 0;
  }
}
