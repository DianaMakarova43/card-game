<template>
  <q-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" :position="position">
    <q-card style="width: 600px">
      <q-card-section class="row items-center no-wrap">
        <div class="text-h6">🎒 Коллекции</div>
      </q-card-section>

      <q-card-section>
        <div class="collect__imgs">
          <div class="img" v-for="item in items" :key="item.id">
            <img :src="item.imageUrl" alt="" @click="getCharacter(item.id, item.imageUrl)" />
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
    modelValue: Boolean,
    position: {
      type: String,
      default: 'top'
    },
    items: {
      type: Array,
      default: () => []
    }
  },
  emits: ['update:modelValue', 'show-card'],
  mixins: [UserMixin],
  methods: {
    async getCharacter(id, imageUrl) {
      try {
        const item = await this.getCollectItemOne(id);
        const itemWithImage = { ...item, imageUrl }; 
        this.$emit('update:modelValue', false);
        this.$emit('show-card', itemWithImage);
      } catch (error) {
        console.error('Ошибка при загрузке:', error);
      }
    }
  }
};
</script>

<style lang="scss">
.collect__imgs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: start;
  gap: 20px;

  .img {
    width: 30%;

    img {
      width: 100px;
      margin: auto;
      cursor: pointer;
    }
  }
}
</style>