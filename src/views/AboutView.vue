<template>
  <section class="about-content">
    <h1>Sreypov Hut</h1>
    <p class="role">Web Development</p>
    <p class="summary">
      Motivated Junior Full-Stack Web Developer with hands-on experience building responsive and
      user-friendly web applications through real projects and collaborative teamwork. Passionate
      about learning new technologies, improving technical skills, and delivering efficient web
      solutions. Currently pursuing an Associate Degree in Web Programming at PNC.
    </p>
  </section>
</template>

<style scoped>
.about-content {
  max-width: 720px;
  padding-bottom: 1.25rem;
  border-bottom: 2px solid #c8b8a2;
}

.about-content h1 {
  margin: 0;
  color: #17384a;
  font-size: 3rem;
  line-height: 1.1;
}

.role {
  margin: 0.75rem 0 1rem;
  padding-bottom: 0.65rem;
  border-bottom: 4px solid #c8b8a2;
  color: #f0a51b;
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.summary {
  margin: 0;
  color: #8a8a8a;
  font-size: 1.25rem;
  line-height: 1.45;
  text-align: justify;
}

@media (max-width: 720px) {
  .about-content h1 {
    font-size: 2.4rem;
  }

  .role {
    font-size: 1.4rem;
  }

  .summary {
    font-size: 1.05rem;
    text-align: left;
  }
}
</style>
