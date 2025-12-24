<template>
  <q-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" :position="position">
    <q-card style="width: 600px">
      <q-card-section class="row items-center no-wrap">
        <div class="text-h6 title">Выберите бой</div>
      </q-card-section>

      <q-card-section>
        <div class="battle__imgs">
          <div class="img" v-for="item in items" @click="createBattle(item.id)">
            <img :src="item.imageUrl" alt="">
          </div>
        </div>

      </q-card-section>

      <q-card-actions align="right">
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
      required: true
    },
    position: {
      type: String,
      default: 'top'
    },
    items: {
      type: Array,
      default: []
    }
  },
  emits: ['update:modelValue'],
  mixins: [UserMixin],
  methods: {
    async createBattle(battleId) {
      await this.getOrCreateUserBattleMode(battleId)
      this.$emit('update:modelValue', false)
      this.$emit('get-character', battleId);
    }
  }
}
</script>
<style lang="scss" scoped>
.title {
  margin: auto;
}

.battle__imgs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: start;
  gap: 20px;

  .img {
    width: 300px;

    img {
      border-radius: 10px;
    }
  }
}
</style>