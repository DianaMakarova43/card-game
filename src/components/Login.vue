<template>
  <form class="login__form" @submit.prevent="submit">
    <q-input color="teal" filled v-model="login" label="Логин" :dense="dense" class="q-mb-md">
      <template #append>
        <q-icon name="close" @click="login = ''" class="cursor-pointer" />
      </template>
    </q-input>

    <q-input color="teal" filled v-model="password" label="Пароль" :dense="dense" class="q-mb-md">
      <template #append>
        <q-icon name="close" @click="password = ''" class="cursor-pointer" />
      </template>
    </q-input>

    <q-btn color="primary" class="q-mr-sm" label="Сохранить" type="submit" />

    <q-btn color="primary" :label="loginUserButton ? 'Есть аккаунт? Авторизируйся!' : 'Нет аккаунта? Зарегистрируйся!'"
      @click="updateLoginUserButton" />
  </form>
</template>

<script>
import UserMixin from "../mixins/UserMixin.vue";

export default {
  name: "Login",
  mixins: [UserMixin],

  data() {
    return {
      login: "",
      password: "",
      dense: false,
      loginUserButton: false,
    };
  },

  methods: {
    updateLoginUserButton() {
      this.loginUserButton = !this.loginUserButton;
      this.$emit("update-login", this.loginUserButton);
    },

    async submit() {
      try {
        let response;

        if (!this.loginUserButton) {
          response = await this.loginUser(this.login, this.password);
        } else {
          response = await this.registerUser(this.login, this.password);
        }

        if (response) {
          this.$emit("login-success", response);
        } else {
          alert("Ошибка: токен не получен");
        }
      } catch (error) {
        alert("Ошибка авторизации");
      }
    },
  },
};
</script>

<style scoped lang="scss">
.login {
  &__form {
    width: 460px;
  }
}
</style>