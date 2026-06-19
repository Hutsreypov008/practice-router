<template>
  <div class="page">
    <div v-if="project" class="detail-card">
      <h2>{{ project.title }}</h2>
      <div class="project-meta">
        <span class="role">{{ project.role }}</span>
        <span>{{ project.date }}</span>
      </div>

      <ul>
        <li v-for="item in project.responsibilities" :key="item">{{ item }}</li>
      </ul>

      <p class="tech-stack">{{ project.technologies.join(' | ') }}</p>

      <a v-if="project.link" :href="project.link" target="_blank" rel="noreferrer" class="btn">
        View Project Link
      </a>
      <router-link to="/projects" class="back-link">Back to Projects</router-link>
    </div>
    <div v-else>
      <p>Project not found.</p>
      <router-link to="/projects" class="back-link">Back to Projects</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  id: String
})

const project = ref(null)

const mockData = {
  1: {
    title: 'Nissaet Internship Platform Project',
    role: 'Developer',
    date: 'Feb 2026 - Apr 2026',
    responsibilities: [
      'Built a full-stack internship platform connecting students and employers.',
      'Developed Node.js REST APIs, designed MySQL schemas, and implemented Redis caching.'
    ],
    technologies: ['Node.js', 'React.js', 'MySQL', 'Redis', 'Postman'],
    link: ''
  },
  2: {
    title: 'Booking System Project',
    role: 'Developer & QA',
    date: 'May 2026 - June 2026',
    responsibilities: [
      'Developed RESTful APIs using Node.js for booking and user management.',
      'Designed and managed MySQL database schemas for booking and user data.'
    ],
    technologies: ['Node.js', 'TypeScript', 'OOP', 'MySQL', 'Postman'],
    link: ''
  },
  3: {
    title: 'Task Management Project',
    role: 'Developer',
    date: 'Dec 2025 - Jan 2026',
    responsibilities: [
      'Built a web-based task management app with features for task creation, status updates, and priority filtering.',
      'Collaborated using GitHub and Jira for version control and project tracking.'
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'GitHub', 'Jira'],
    link: ''
  }
}

onMounted(() => {
  project.value = mockData[props.id]
})
</script>

<style scoped>
.detail-card {
  border: 1px solid #d7dde2;
  border-radius: 8px;
  padding: 1.25rem;
  background: #ffffff;
}

.detail-card h2 {
  margin-top: 0;
  color: #17384a;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: #777777;
  font-style: italic;
}

.role {
  color: #e58a00;
  font-style: normal;
  font-weight: 700;
}

li {
  margin-bottom: 0.5rem;
}

.tech-stack {
  color: #17384a;
  font-weight: 700;
}

.btn,
.back-link {
  display: inline-block;
  margin-right: 0.75rem;
  color: #42b883;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 640px) {
  .project-meta {
    display: block;
  }

  .project-meta span {
    display: block;
    margin-top: 0.25rem;
  }
}
</style>
