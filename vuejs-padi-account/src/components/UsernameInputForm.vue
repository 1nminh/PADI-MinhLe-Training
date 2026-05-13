<script>
import { mapState } from "vuex";
import { debounce } from "lodash-es";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  name: "UsernameInputForm",

  props: {
    initialEmail: {
      type: String,
      default: "",
    },
  },

  emits: ["inputEmail"],

  data() {
    return {
      displayWarningEmail: false,
      displayBlankEmailWarning: false,
      inputEmail: this.initialEmail,
    };
  },
  watch: { inputEmail: "handleEmailInputDebounced" },
  computed: {
    ...mapState({
      myValue: (state) => state.myValue,
      darkMode: (state) => state.darkMode,
    }),
  },
  methods: {
    clickForward() {
      if (!this.inputEmail) {
        this.displayBlankEmailWarning = true;
        this.displayWarningEmail = false;
      } else if (emailRegex.test(this.inputEmail)) {
        this.$store.commit("setValidEmail", true);
        this.$emit("inputEmail", this.inputEmail);
        this.displayWarningEmail = false;
        this.displayBlankEmailWarning = false;
      } else {
        this.$store.commit("setValidEmail", false);
        this.displayWarningEmail = true;
        this.displayBlankEmailWarning = false;
      }
    },
    handleEmailInputDebounced: debounce(function () {
      if (!this.inputEmail) {
        this.displayBlankEmailWarning = true;
        this.displayWarningEmail = false;
      } else if (emailRegex.test(this.inputEmail)) {
        this.displayWarningEmail = false;
        this.displayBlankEmailWarning = false;
      } else {
        this.displayWarningEmail = true;
        this.displayBlankEmailWarning = false;
      }
    }, 500),
  },

  mounted() {
    this.$store.commit("setValidEmail", false);
  },
};
</script>

<template>
  <div class="main-container">
    <div class="login-container" :class="{ 'dark-mode': darkMode }">
      <h2 class="login-container__heading-2">{{ $t("sign_in") }}.</h2>
      <div class="margin-10">
        <span>{{ $t("dont_have_an_account") }}</span>
        <a href="" class="link-text-color margin-left-10">{{
          $t("create_an_account")
        }}</a>
      </div>
      <div>
        <input
          v-model="inputEmail"
          :placeholder="$t('email')"
          class="login-container__input-text margin-10"
          :class="{
            'warning-border': displayWarningEmail || displayBlankEmailWarning,
          }"
          @input="handleEmailInputDebounced"
        />
        <span v-if="displayWarningEmail" class="warning-text">
          {{ $t("enter_valid_email") }}
        </span>
        <span v-if="displayBlankEmailWarning" class="warning-text">
          {{ $t("email_blank_error") }}
        </span>
        <input
          type="button"
          :value="$t('next')"
          @click="clickForward"
          class="login-container__input-button margin-10"
        />
        <a href="" class="link-text-color margin-10">
          {{ $t("forgot_your_password") }}
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
