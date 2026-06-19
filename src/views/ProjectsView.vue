<template>
  <div class="page">
    <h1>Work Experience Projects</h1>
    <div class="project-list">
      <div v-for="project in projects" :key="project.id" class="project-card">
        <div class="project-header">
          <h3>{{ project.title }}</h3>
          <span>{{ project.date }}</span>
        </div>
        <p class="role">{{ project.role }}</p>
        <p>{{ project.description }}</p>
        <p class="tech-stack">{{ project.technologies.join(' | ') }}</p>
        <router-link :to="{ name: 'project-detail', params: { id: project.id } }" class="btn">
          View Details
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const projects = ref([
  {
    id: 1,
    title: 'Nissaet Internship Platform Project',
    role: 'Developer',
    date: 'Feb 2026 - Apr 2026',
    description: 'A full-stack internship platform connecting students and employers.',
    technologies: ['Node.js', 'React.js', 'MySQL', 'Redis', 'Postman']
  },
  {
    id: 2,
    title: 'Booking System Project',
    role: 'Developer & QA',
    date: 'May 2026 - June 2026',
    description: 'A booking and user management system with RESTful APIs and database schemas.',
    technologies: ['Node.js', 'TypeScript', 'OOP', 'MySQL', 'Postman']
  },
  {
    id: 3,
    title: 'Task Management Project',
    role: 'Developer',
    date: 'Dec 2025 - Jan 2026',
    description: 'A web-based task management app with creation, status update, and priority filtering features.',
    technologies: ['JavaScript', 'HTML', 'CSS', 'GitHub', 'Jira']
  }
])
</script>

<style scoped>
.project-list {
  display: grid;
  gap: 1rem;
}

.project-card {
  border: 1px solid #d7dde2;
  border-radius: 8px;
  padding: 1rem;
  background: #ffffff;
}

.project-header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: baseline;
}

.project-header h3 {
  margin: 0;
  color: #17384a;
}

.project-header span {
  color: #777777;
  font-style: italic;
  white-space: nowrap;
}

.role {
  margin: 0.25rem 0;
  color: #e58a00;
  font-weight: 700;
}

.tech-stack {
  color: #17384a;
  font-weight: 700;
}

.btn {
  display: inline-block;
  color: #ffffff;
  background: #42b883;
  border-radius: 6px;
  padding: 0.5rem 0.75rem;
  text-decoration: none;
  font-weight: 700;
}

@media (max-width: 640px) {
  .project-header {
    display: block;
  }

  .project-header span {
    display: block;
    margin-top: 0.25rem;
    white-space: normal;
  }
}
</style>
