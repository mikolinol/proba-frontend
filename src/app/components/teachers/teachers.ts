import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeacherService } from '../../services/teacher';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './teachers.html',
  styleUrl: './teachers.css'
})
export class TeachersComponent implements OnInit {

  teachers: any[] = [];
  newTeacher = { firstname: '', lastname: '', patronymic: '' };
  isEditing = false;
  editId: number = 0;

  constructor(private teacherService: TeacherService) {}

  ngOnInit() {
    this.loadTeachers();
  }

  loadTeachers() {
    this.teacherService.getAll().subscribe(data => this.teachers = data);
  }

  save() {
    if (this.isEditing) {
      this.teacherService.update(this.editId, this.newTeacher).subscribe(() => {
        this.loadTeachers();
        this.reset();
      });
    } else {
      this.teacherService.save(this.newTeacher).subscribe(() => {
        this.loadTeachers();
        this.reset();
      });
    }
  }

  edit(teacher: any) {
    this.newTeacher = { ...teacher };
    this.isEditing = true;
    this.editId = teacher.id;
  }

  delete(id: number) {
    this.teacherService.delete(id).subscribe(() => this.loadTeachers());
  }

  reset() {
    this.newTeacher = { firstname: '', lastname: '', patronymic: '' };
    this.isEditing = false;
    this.editId = 0;
  }
}
