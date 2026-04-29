import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AssignmentService } from '../../services/assignment';

@Component({
  selector: 'app-assignments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assignments.html',
  styleUrl: './assignments.css'
})
export class AssignmentsComponent implements OnInit {

  assignments: any[] = [];
  selectedAssignment: any = null;
  solutionText: string = '';
  isEditing = false;
  editId: number = 0;

  newAssignment: any = {
    name: '',
    description: '',
    deadline: null,
    status: 1,
    grade: null
  };

  constructor(private assignmentService: AssignmentService) {}

  ngOnInit() {
    this.loadAssignments();
  }

  loadAssignments() {
    this.assignmentService.getAll().subscribe(data => this.assignments = data);
  }

  open(assignment: any) {
    this.selectedAssignment = assignment;
  }

  close() {
    this.selectedAssignment = null;
    this.solutionText = '';
  }

  save() {
    const data = {
      name: this.newAssignment.name,
      description: this.newAssignment.description,
      status: this.newAssignment.status || 1,
      grade: this.newAssignment.grade,
      deadline: this.newAssignment.deadline || null
    };

    console.log('Отправляем:', data); // для отладки

    if (this.isEditing) {
      this.assignmentService.update(this.editId, data).subscribe(() => {
        this.loadAssignments();
        this.reset();
      });
    } else {
      this.assignmentService.save(data).subscribe(() => {
        this.loadAssignments();
        this.reset();
      });
    }
  }

  edit(assignment: any) {
    this.newAssignment = { ...assignment, status: assignment.status?.id || 1 };
    this.isEditing = true;
    this.editId = assignment.id;
  }

  delete(id: number) {
    this.assignmentService.delete(id).subscribe(() => this.loadAssignments());
  }

  reset() {
    this.newAssignment = { name: '', description: '', deadline: '', status: 1, grade: null };
    this.isEditing = false;
    this.editId = 0;
  }

  submitSolution() {
    const id = this.selectedAssignment.id;
    const data = {
      name: this.selectedAssignment.name,
      description: this.selectedAssignment.description,
      deadline: this.selectedAssignment.deadline,
      grade: this.selectedAssignment.grade,
      status: 2
    };

    this.assignmentService.update(id, data).subscribe(() => {
      this.solutionText = '';
      this.selectedAssignment = null;
      this.loadAssignments();
    });
  }
  getStatusName(status: any): string {
    if (!status) return 'Не начато';
    const names: any = {
      1: 'Не начато',
      2: 'Отправлено',
      3: 'Проверено',
      4: 'Просрочено'
    };
    return names[status] || 'Не начато';
  }
  review() {
    const id = this.selectedAssignment.id;
    const data = {
      name: this.selectedAssignment.name,
      description: this.selectedAssignment.description,
      deadline: this.selectedAssignment.deadline,
      grade: this.selectedAssignment.grade,
      status: 3,
      comment: this.selectedAssignment.comment
    };

    this.assignmentService.update(id, data).subscribe(() => {
      this.selectedAssignment = null;
      this.loadAssignments();
    });
  }
}
