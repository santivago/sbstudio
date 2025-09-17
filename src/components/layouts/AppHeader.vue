<template>
  <header
    class="absolute top-0 left-0 w-full z-50 px-8 py-4 flex justify-between items-center opacity-0 animate-fade-in-header"
  >
    <!-- Logo a sinistra -->
    <div class="logo font-bold text-2xl cursor-pointer" @click="handleLogoClick">
      <img
        src="/src/assets/images/logo-basic.png"
        alt="right"
        class="w-12 pt-4 object-contain opacity-0 translate-y-10 animate-fade-in"
      />
    </div>

    <!-- Menu a destra -->
    <nav class="space-x-16 text-neutral-50 px-12 uppercase font-semibold">
      <a
        href="#home"
        class="hover:text-[#0caaff] transition-colors duration-300 cursor-pointer"
        @click="handleClick('Home')"
        >Home</a
      >
      <a
        href="#about"
        class="hover:text-[#0caaff] transition-colors duration-300 cursor-pointer"
        @click="handleClick('About')"
        >About</a
      >
      <a
        href="#services"
        class="hover:text-[#0caaff] transition-colors duration-300 cursor-pointer"
        @click="handleClick('Services')"
        >Services</a
      >
      <a
        href="#contact"
        class="hover:text-[#0caaff] transition-colors duration-300 cursor-pointer"
        @click="handleClick('Contact')"
        >Contact</a
      >
    </nav>
  </header>
</template>

<script setup>
const handleClick = (section) => {
  alert(`Hai cliccato su ${section}`)
}

const handleLogoClick = () => {
  alert('Hai cliccato sul logo!')
}
</script>

<style>
@keyframes fade-in-header {
  0% {
    opacity: 0;
    transform: translateY(-20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-header {
  animation: fade-in-header 0.8s ease-out forwards;
}
</style>
