<template>
  <q-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" :position="position">
    <q-card style="width: 600px">
      <q-card-section class="row items-center no-wrap">
        <div class="text-h6">Кого вы хотите скрестить?</div>
      </q-card-section>

      <q-card-section>
        <div class="crossing__imgs">
          <div class="img" v-for="item in items" :key="item.id" @click="choiceImg(item)">
            <div class="card-image" :class="rarityClass(item.rarityType)">
              <img :src="item.imageUrl" alt="" />
              <h7 style="display: flex; justify-content: center;">{{ item.fractionType }}</h7>
            </div>

          </div>
        </div>
      </q-card-section>

      <q-card-section>
        <div class="crossing__block">
          <div class="crossing__block-one">
            <img v-if="selected[0]" :src="selected[0]" alt="first" />
          </div>
          <span>+</span>
          <div class="crossing__block-two">
            <img v-if="selected[1]" :src="selected[1]" alt="second" />
          </div>
        </div>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Очистить" color="negative" @click="clearSelection" v-if="selected.length" />
        <q-btn unelevated color="green" label="Скрестить" :disable="selected.length < 2" @click="cross" />
        <q-btn flat label="Закрыть" color="primary" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import UserMixin from '../mixins/UserMixin.vue';

export default {
  props: {
    modelValue: {
      type: Boolean,
      required: true,
    },
    position: {
      type: String,
      default: "top",
    },
    items: {
      type: Array,
      default: () => [],
    },
  },
  emits: ["update:modelValue", "cross"],
  mixins: [UserMixin],
  data() {
    return {
      selected: [],
      selectedCards: []
    };
  },
  methods: {
    rarityClass(type) {
      switch (type?.toLowerCase()) {
        case "uncommon":
          return "uncommon";
        case "rare":
          return "rare";
        case "epic":
          return "epic";
        case "legend":
        case "legendary":
          return "legend";
        default:
          return "";
      }
    },
    choiceImg(item) {
      if (this.selected.length >= 2) {
        this.selected = [item.imageUrl];
        this.selectedCards = [item];
      } else if (!this.selected.includes(item.imageUrl)) {
        this.selected.push(item.imageUrl);
        this.selectedCards.push(item);
      }
    },
    clearSelection() {
      this.selected = [];
      this.selectedCards = []
    },
    async cross() {
      if (this.selected.length === 2) {
        const response = await this.mergeCharacters(this.selectedCards[0].id, this.selectedCards[1].id)
        if (response) {
          console.log(3)
        }
      }
    },
  },
};
</script>
<style lang="scss">
.crossing__imgs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: start;
  gap: 30px;

  .img {
    width: 20%;

    img {
      width: 150px;
      border-radius: 20px;
      margin: auto;
      cursor: pointer;
      object-fit: cover;
      transition: all 0.2s;

      &:hover {
        transform: scale(1.05);
      }
    }


  }

  .card-image {
    position: relative;
    overflow: hidden;
    border-radius: 20px !important;

    &.uncommon {
      box-shadow: 0 0 20px 4px rgba(0, 255, 0, 0.6);
      animation: pulse-green 2s infinite;
    }

    &.rare {
      box-shadow: 0 0 25px 6px rgba(0, 102, 255, 0.6);
      animation: pulse-blue 2s infinite;
    }

    &.epic {
      box-shadow: 0 0 30px 8px rgba(163, 73, 164, 0.7);
      animation: pulse-purple 2s infinite;
    }

    &.legend {
      box-shadow: 0 0 40px 20px rgba(255, 165, 0, 0.8);
      animation: pulse-orange 2s infinite;
    }
  }

  @keyframes pulse-green {

    0%,
    100% {
      filter: brightness(1);
    }

    50% {
      filter: brightness(1.4);
    }
  }

  @keyframes pulse-blue {

    0%,
    100% {
      filter: brightness(1);
    }

    50% {
      filter: brightness(1.4);
    }
  }

  @keyframes pulse-purple {

    0%,
    100% {
      filter: brightness(1);
    }

    50% {
      filter: brightness(1.4);
    }
  }

  @keyframes pulse-orange {

    0%,
    100% {
      filter: brightness(1);
    }

    50% {
      filter: brightness(1.4);
    }
  }
}

.crossing {

  &__block {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 50px;

    &-one,
    &-two {
      width: 100px;
      height: 125px;
      border: 2px solid black;
      border-radius: 20px;
      background: #727272;
    }

    img {
      width: 100px;
      border-radius: 20px;
      margin: auto;
      cursor: pointer;
    }

    span {
      font-size: 40px;
    }
  }

}
</style>