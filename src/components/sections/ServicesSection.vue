<template>
  <section id="services" class="py-8 pb-40">
    <!-- Separatore -->
    <div class="flex items-center justify-center px-20 pb-20 opacity-25">
      <div class="flex-grow border-t border-gray-300"></div>
      <img src="/src/assets/images/logo-basic.png" alt="Logo" class="w-8 h-8 mx-8" />
      <div class="flex-grow border-t border-gray-300"></div>
    </div>

    <!-- Contenuto -->
    <div class="container mx-auto text-center px-4 text-white">
      <h2 class="text-4xl font-bold mb-4 service-animate opacity-0">I nostri servizi</h2>
      <p class="text-l font-medium mb-12 service-animate opacity-0 text-gray-400">
        Uniamo creatività, strategia e competenza tecnica per far crescere il tuo brand.
      </p>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="service-card-wrapper opacity-0 service-animate" style="transition-delay: 0.1s">
          <div class="service-card p-8 rounded-lg shadow-lg">
            <img
              src="/src/assets/images/icons/cel.png"
              alt="Social Media Icon"
              class="h-16 w-16 mx-auto mb-4"
            />
            <h3 class="text-2xl font-semibold mb-2">Social Media Manager</h3>
            <p class="text-gray-600">
              Dalla creazione di contenuti al monitoraggio delle performance, gestiamo la tua
              presenza sui social.
            </p>
          </div>
        </div>

        <div class="service-card-wrapper opacity-0 service-animate" style="transition-delay: 0.3s">
          <div class="service-card p-8 rounded-lg shadow-lg">
            <img
              src="/src/assets/images/icons/video.png"
              alt="Videomaker Icon"
              class="h-16 w-16 mx-auto mb-4"
            />
            <h3 class="text-2xl font-semibold mb-2">Videomaker</h3>
            <p class="text-gray-600">
              Realizziamo video professionali che raccontano la tua storia. Dai reel agli spot
              pubblicitari.
            </p>
          </div>
        </div>

        <div class="service-card-wrapper opacity-0 service-animate" style="transition-delay: 0.5s">
          <div class="service-card p-8 rounded-lg shadow-lg">
            <img
              src="/src/assets/images/icons/design.png"
              alt="Graphic Design Icon"
              class="h-16 w-16 mx-auto mb-4"
            />
            <h3 class="text-2xl font-semibold mb-2">Grafica e Design</h3>
            <p class="text-gray-600">
              Dal logo al packaging, curiamo ogni dettaglio visivo del tuo brand con coerenza e
              impatto.
            </p>
          </div>
        </div>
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
/* Card hover */
.service-card {
  background-image: linear-gradient(rgba(146, 12, 255, 0.4), rgba(0, 0, 0, 0.7));
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.service-card:hover p {
  color: white;
  transition: color 0.3s ease;
}

.service-card h3 {
  color: white;
}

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

.service-card-wrapper.animate-fade-in,
.service-animate.animate-fade-in {
  animation: fade-in 0.8s ease-out forwards;
}
</style>
