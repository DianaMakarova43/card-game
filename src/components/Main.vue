<template>
  <div class="main__fon" :class="{ logged: token }">
    <transition name="fade-scale" mode="out-in">
      <!-- Авторизованный пользователь -->
      <div v-if="token" key="welcome" class="welcome">
        <q-btn class="logout-btn" color="negative" icon="logout" label="Выйти из аккаунта" @click="logout" unelevated />

        <div class="floating-buttons">
          <q-btn color="black" icon="person" label="Бой" unelevated @click="openBattle()" />

          <q-btn color="orange" icon="assignment" label="Ежедневные задания" unelevated @click="openTasks()" />

          <q-btn color="purple" icon="science" label="Скрещивание" unelevated @click="open('crossing')" />

          <q-btn color="primary" icon="inventory_2" label="Инвентарь" unelevated @click="open('invent')" />

          <q-btn color="secondary" icon="collections" label="Коллекции" unelevated @click="open('collect')" />
        </div>

        <InventoryModal v-model="dialogOne" :items="items" position="bottom" />
        <CollectModal v-model="dialogTwo" @show-card="handleShowCard" :items="items" position="bottom" />
        <CrossingModal v-model="dialogThree" :items="items" position="bottom" />
        <IventModal v-model="dialogFour" v-model:tasks="tasks" />
        <BattleModal v-model="dialogFive" :items="battle" position="left" @get-character="getCharacter" />
        <Card v-if="selectedCard" :data="selectedCard" :ivent="ivent" @close="selectedCard = null"
          @refresh-character="handleRefreshCharacter" />

        <Tabs v-if="battleId" :items="items" :battleId="battleId" />
      </div>

      <!-- Не авторизован -->
      <div v-else key="login" class="login-wrapper">
        <div class="text-h4 q-mb-md">
          {{ loginUserButtonFromChild ? 'Регистрация' : 'Авторизация' }}
        </div>
        <Login class="login" @update-login="handleLoginUserButton" @login-success="handleLoginSuccess" />
      </div>
    </transition>
  </div>
</template>


<script>
import Login from "./Login.vue";
import InventoryModal from "./InventoryModal.vue";
import Card from "./Card.vue";
import CollectModal from "./CollectModal.vue";
import CrossingModal from "./CrossingModal.vue";
import BattleModal from "./BattleModal.vue";
import UserMixin from "../mixins/UserMixin.vue";
import IventModal from "./IventModal.vue";
import Tabs from "./Tabs.vue";

export default {
  name: "Main",
  components: { Login, InventoryModal, CollectModal, Card, CrossingModal, IventModal, BattleModal, Tabs },
  mixins: [UserMixin],

  data() {
    return {
      loginUserButtonFromChild: false,
      token: localStorage.getItem("authToken"),
      dialogOne: false,
      dialogTwo: false,
      dialogThree: false,
      dialogFour: false,
      dialogFive: false,
      items: [],
      position: "bottom",
      selectedCard: null,
      ivent: [],
      tasks: [],
      battle: [],
      battleId: null
    };
  },

  methods: {
    async openBattle() {
      const battle = await this.getBattleModes()
      const battleWithImages = await Promise.all(
        battle.map(async (eq) => ({
          ...eq,
          imageUrl: await this.getImage(eq.image),
        }))
      );
      this.battle = battleWithImages
      this.dialogFive = true;
    },
    async getCharacter(battleId) {
      this.battleId = battleId
      this.selectedCard = null

      const items = await this.getCollectItems();
       const itemsWithImages = await Promise.all(
          items.map(async (item) => ({
            ...item,
            imageUrl: await this.getImage(item.image),
          }))
        );

        this.items = itemsWithImages;
    },
    async handleRefreshCharacter(characterId) {
      const response = await this.getCollectItemOne(characterId)
      const equipmentsWithImages = await Promise.all(
        response.equipments.map(async (eq) => ({
          ...eq,
          imageUrl: await this.getImage(eq.image),
        }))
      );

      this.selectedCard = {
        ...response,
        imageUrl: await this.getImage(response.image),
        equipments: equipmentsWithImages,
      };

      const items = await this.getInventaryItems()

      const itemsWithImages = await Promise.all(
        items.map(async (item) => ({
          ...item,
          imageUrl: await this.getImage(item.image),
        }))
      );

      this.ivent = itemsWithImages;

      this.battleId = null
    },

    handleLoginUserButton(val) {
      this.loginUserButtonFromChild = val;
    },

    handleLoginSuccess(newToken) {
      localStorage.setItem("authToken", newToken);
      this.token = newToken;
    },

    logout() {
      localStorage.removeItem("authToken");
      this.token = null;
    },
    async handleShowCard(item) {
      this.selectedCard = item;

      const equipmentsWithImages = await Promise.all(
        item.equipments.map(async (eq) => ({
          ...eq,
          imageUrl: await this.getImage(eq.image),
        }))
      );

      const items = await this.getInventaryItems()

      const itemsWithImages = await Promise.all(
        items.map(async (item) => ({
          ...item,
          imageUrl: await this.getImage(item.image),
        }))
      );

      this.ivent = itemsWithImages;
      this.selectedCard = {
        ...item,
        equipments: equipmentsWithImages
      };
    },
    async open(type) {
      try {
        const items =
          type === "invent"
            ? await this.getInventaryItems()
            : await this.getCollectItems();

        const itemsWithImages = await Promise.all(
          items.map(async (item) => ({
            ...item,
            imageUrl: await this.getImage(item.image),
          }))
        );

        this.items = itemsWithImages;

        if (type === "invent") this.dialogOne = true;
        else if (type === "collect") this.dialogTwo = true;
        else if (type === "crossing") this.dialogThree = true;
      } catch (error) {
        console.error("Ошибка при загрузке:", error);
      }
    },
    async openTasks() {
      this.tasks = await this.getUserDailyTask()
      this.dialogFour = true;
    }
  },
};
</script>

<style lang="scss">
.main__fon {
  position: relative;
  height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: url("src/assets/fon.jpeg") center/cover no-repeat;
  transition: background 0.8s ease, filter 0.8s ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(255, 255, 255, 0.6);
    z-index: 0;
    transition: background 0.8s ease;
  }

  &.logged::before {
    background: rgba(255, 255, 255, 0.2);
  }

  &>* {
    position: relative;
    z-index: 1;
  }
}

.welcome {
  position: relative;
  width: 100%;
  height: 100%;
}

.logout-btn {
  position: absolute !important;
  top: 20px;
  right: 20px;
  z-index: 5;
}

.floating-buttons {
  position: absolute;
  bottom: 20px;
  right: 20px;
  display: flex;
  gap: 20px;

  .q-btn {
    width: 250px;
    font-weight: 500;
    transition: transform 0.2s ease;

    &:hover {
      transform: translateY(-2px);
    }
  }
}

.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.6s ease;
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

.login-wrapper {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  text-align: center;
  transition: all 0.3s ease;
}
</style>
