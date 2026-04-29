import { Routes } from '@angular/router';
import { GroupsComponent } from './components/groups/groups';
import { StudentsComponent } from './components/students/students';
import { TeachersComponent } from './components/teachers/teachers';
import { AssignmentsComponent } from './components/assignments/assignments';

export const routes: Routes = [
  { path: '', redirectTo: 'groups', pathMatch: 'full' },
  { path: 'groups', component: GroupsComponent },
  { path: 'students', component: StudentsComponent },
  { path: 'teachers', component: TeachersComponent },
  { path: 'assignments', component: AssignmentsComponent }
];
