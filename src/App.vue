<template>
  <div id="app-container">
    <nav class="navbar">
      <div class="logo">MyDevSpace</div>
      <div class="nav-links">
        <router-link to="/">Home</router-link>
        <router-link to="/about">About</router-link>
        <router-link to="/projects">Projects</router-link>
      </div>
    </nav>

    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
/* Navbar base styles */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #1e1e24;
  color: white;
}

.nav-links a {
  color: #a0aec0;
  text-decoration: none;
  margin-left: 1.5rem;
  font-weight: 500;
  transition: color 0.2s ease;
  padding-bottom: 4px;
}

.nav-links a:hover {
  color: #ffffff;
}

/* Active link styling */
.nav-links .router-link-active {
  color: #42b883;
  border-bottom: 2px solid #42b883;
  font-weight: bold;
}

/* Global page padding */
.main-content {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  font-family: sans-serif;
}
</style>
