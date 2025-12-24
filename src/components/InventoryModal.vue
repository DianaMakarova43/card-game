<template>
  <q-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" :position="position">
    <q-card style="width: 600px">
      <q-card-section class="row items-center no-wrap">
        <div class="text-h6">🎒 Инвентарь</div>
      </q-card-section>

      <q-card-section>
        <div class="inventory__imgs">
          <div class="img" v-for="item in items">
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
  emits: ['update:modelValue']
}
</script>
<style lang="scss">
.inventory__imgs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: start;
  gap: 20px;

  .img {
    width: 22%;

    img {
      width: 50px;
      margin: auto;
      cursor: pointer;
    }
  }
}
</style>