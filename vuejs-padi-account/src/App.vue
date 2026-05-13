<script>
import Navbar from "@/components/Navbar.vue";

export default {
  components: {
    Navbar,
  },
  created() {
    this.$store.commit("setDarkMode", false);
  },
};
</script>

<template>
  <Navbar />
  <router-view />
</template>

<style scoped></style>
