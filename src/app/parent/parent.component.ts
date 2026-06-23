import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../services/course.service';
import { Student } from '../models/student';
import { Course } from '../models/course';
import { Enrollment } from '../models/enrollment';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, FormsModule, ChildComponent],
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.css']
})
export class ParentComponent implements OnInit {
  students: Student[] = [];
  courses: Course[] = [];
  enrollments: Enrollment[] = [];

  selectedStudentId: number | null = null;
  selectedCourses: string[] = [];
  editingEnrollmentId: number | null = null;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.loadStudents();
    this.loadCourses();
    this.loadEnrollments();
  }

  loadStudents(): void {
    this.courseService.getStudents().subscribe(data => this.students = data);
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe(data => this.courses = data);
  }

  loadEnrollments(): void {
    this.courseService.getEnrollments().subscribe(data => this.enrollments = data);
  }

  onCourseToggle(courseName: string, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      this.selectedCourses.push(courseName);
    } else {
      this.selectedCourses = this.selectedCourses.filter(c => c !== courseName);
    }
  }

  isCourseSelected(courseName: string): boolean {
    return this.selectedCourses.includes(courseName);
  }

  onEnroll(): void {
    if (!this.selectedStudentId || this.selectedCourses.length === 0) {
      alert('Please select a student and at least one course.');
      return;
    }

    const student = this.students.find(s => s.id == this.selectedStudentId);
    if (!student) return;

    const enrollment: Enrollment = {
      studentId: student.id,
      studentName: student.name,
      courses: [...this.selectedCourses]
    };

    if (this.editingEnrollmentId !== null) {
      enrollment.id = this.editingEnrollmentId;
      this.courseService.updateEnrollment(enrollment).subscribe(() => {
        this.loadEnrollments();
        this.resetForm();
      });
    } else {
      this.courseService.createEnrollment(enrollment).subscribe(() => {
        this.loadEnrollments();
        this.resetForm();
      });
    }
  }

  onEdit(enrollment:Enrollment): void{ 
    this.editingEnrollmentId=enrollment.id!;
    this.selectedStudentId=enrollment.studentId;
    this.selectedCourses=[...enrollment.courses];
  }

  onDelete(id: number): void {
    this.courseService.deleteEnrollment(id).subscribe(() => {
      this.loadEnrollments();
    });
    this.resetForm();
  }

  resetForm():void{ 
    this.selectedStudentId=null;
    this.selectedCourses=[];
    this.editingEnrollmentId=null;
  }
}