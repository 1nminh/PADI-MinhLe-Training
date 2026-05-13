<script>
export default {
  data() {
    return {
      firstName: "John",
      lastName: "Doe",
      isActive: true,
      hasError: false,
      error: null,
      activeClass: "active",
      errorClass: "text-danger",
      styleObject: {
        color: "red",
        fontSize: "13px",
      },
      awesome: true,
      isShow: false,
      parentMessage: "Parent",
      items: [
        { message: "Foo1", id: "1" },
        { message: "Bar1", id: "2" },
      ],
      myObject: {
        title: "How to do lists in Vue",
        author: "Jane Doe",
        publishedAt: "2016-04-10",
      },
      numbers: [1, 2, 3, 4, 5],
    };
  },
  computed: {
    fullName: {
      get() {
        return this.firstName + " " + this.lastName;
      },
      set(newValue) {
        [this.firstName, this.lastName] = newValue.split(" ");
      },
    },
    classObject() {
      return {
        active: this.isActive && !this.error,
        "text-danger": this.error === "fatal",
      };
    },
    evenNumbers() {
      return this.numbers.filter((n) => n % 2 === 0);
    },
  },
};
</script>

<template>
  <p :class="$attrs.class">Hi!</p>
  <div :class="{ active: isActive }">aaa</div>
  <div class="static" :class="{ active: isActive, 'text-danger': hasError }">
    test text
  </div>
  <p class="text-danger">This text represents danger.</p>
  <div :class="classObject">
    bind to a computed property that returns an object
  </div>
  <div :class="[activeClass, errorClass]">Binding to Arrays</div>
  <div :class="[isActive ? activeClass : '', errorClass]">
    Binding to Arrays with toggle
  </div>
  <div :class="[{ active: isActive }, errorClass]">
    Binding to Arrays with toggle
  </div>
  <div :style="styleObject">Binding to Objects</div>
  <button @click="awesome = !awesome">Toggle</button>

  <h1 v-if="awesome">Vue is awesome!</h1>
  <h1 v-else>Oh no</h1>

  <h1 v-show="isShow">Hello!</h1>

  <template v-if="awesome">
    <li v-for="item in items" :key="item.id">
      {{ item.message }}
    </li>
  </template>
  <li v-for="(item, index) in items" :key="`row-${item.id}`">
    {{ parentMessage }} - {{ index }} - {{ item.message }}
  </li>

  <div>destructuring function arguments</div>
  <li v-for="({ message }, index) in items" :key="`msg-${index}`">
    {{ message }}
  </li>
  <li v-for="({ message }, index) in items" :key="`msg-idx-${index}`">
    {{ message }} {{ index }}
  </li>

  <div>v-for with an Object</div>
  <ul>
    <li v-for="(value, key, index) in myObject" :key="key">
      {{ index }}. {{ key }}: {{ value }}
    </li>
  </ul>

  <span v-for="n in 10" :key="n">{{ n }}</span>

  <div>Displaying Filtered/Sorted Results</div>
  <li v-for="n in evenNumbers" :key="n">{{ n }}</li>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
