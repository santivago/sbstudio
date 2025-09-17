<template>
  <div
    class="h-screen bg-[url('/src/assets/images/sfondo1.png')] bg-cover bg-center flex font-acuminPro pt-6"
  >
    <!-- Colonna sinistra: immagine + testo centrato -->
    <div class="w-1/2 relative flex items-center justify-end">
      <!-- Testo destro-->
      <div class="absolute text-right">
        <p
          class="text-[#0caaff] font-semibold text-xl mt-2 tracking-[.15em] opacity-0 animate-fade-in delay-1"
        >
          SOCIAL BOOST STUDIO
        </p>
        <h1
          class="text-white text-7xl font-acuminProExtraCondensed font-extrabold opacity-0 animate-fade-in delay-2"
        >
          DESIGN, VIDEO E SOCIAL
        </h1>
        <div class="h-1 w-1/3 bg-[#0caaff] ml-auto opacity-0 animate-fade-in delay-3"></div>
        <p
          class="text-white font-semibold text-lg mt-6 leading-6 opacity-0 animate-fade-in delay-4"
        >
          Contenuti visivi e strategie digitali pensate su misura <br />
          per brand, creator e piccole imprese.
        </p>
        <button
          @click="handleClick"
          class="mt-16 px-6 py-2 tracking-[.10em] bg-[#0caaff] uppercase text-gray-900 font-semibold hover:bg-white hover:text-[#0caaff] transition-colors duration-300 text-sm opacity-0 animate-fade-in delay-5"
        >
          Chiedi un preventivo
        </button>
      </div>
    </div>

    <!-- Colonna destra: altra immagine -->
    <div class="px-4 w-1/2 flex items-center justify-start">
      <img
        src="/src/assets/images/santiago1.png"
        alt="right"
        class="h-3/4 object-contain opacity-0 translate-y-10 animate-fade-in"
      />
    </div>
  </div>
</template>

<script setup>
const handleClick = () => {
  alert('Hai cliccato!')
}
</script>

<style>
@keyframes fade-in {
  0% {
    opacity: 0;
    transform: translateY(10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.8s ease-out forwards;
}

.delay-1 {
  animation-delay: 0.2s;
}
.delay-2 {
  animation-delay: 0.4s;
}
.delay-3 {
  animation-delay: 0.6s;
}
.delay-4 {
  animation-delay: 0.8s;
}
.delay-5 {
  animation-delay: 1s;
}
</style>
