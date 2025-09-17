<template>
  <section id="about" class="relative min-h-screen flex items-center">
    <!-- Overlay sfumato -->
    <div class="absolute inset-0 bg-gradient-to-b from-[#41006d] to-black -z-10"></div>

    <div class="container mx-auto flex flex-col md:flex-row items-center px-8 relative z-10">
      <!-- Colonna sinistra: immagine team -->
      <div class="w-full pl-20 md:w-1/2 mb-12 md:mb-0 service-animate opacity-0">
        <img
          src="/src/assets/images/mat-santi.png"
          alt="Team"
          class="w-full rounded-lg shadow-lg transform transition-transform duration-500 hover:scale-105"
        />
      </div>

      <!-- Colonna destra: testo -->
      <div class="w-full md:w-1/2 text-gray-400 service-animate opacity-0">
        <img src="/src/assets/images/logo-full.png" alt="" class="w-20 pb-10" />
        <p class="text-[#0caaff] font-semibold text-xl tracking-[.15em] mb-2">ABOUT US</p>
        <h2 class="text-5xl font-bold mb-4">Chi siamo</h2>
        <p class="text-lg leading-relaxed mb-6">
          Siamo un team creativo e dinamico, appassionato di design, video e strategie digitali. Ci
          piace trasformare le idee in progetti concreti, curando ogni dettaglio per far emergere la
          tua identità.
        </p>
        <p class="text-lg leading-relaxed">
          Lavoriamo con brand, creator e piccole imprese, creando contenuti personalizzati e
          strategie che funzionano davvero.
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )

  document.querySelectorAll('.service-animate').forEach((el) => {
    observer.observe(el)
  })
})
</script>

<style scoped>
/* Animazione fade-in al scroll */
@keyframes fade-in {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.service-animate.animate-fade-in {
  animation: fade-in 0.8s ease-out forwards;
}
</style>
