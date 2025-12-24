<template>
  <q-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" :position="position">
    <q-card style="width: 900px">
      <q-card-section class="row items-center no-wrap">
        <div class="text-h6">Ежедневные задания</div>
      </q-card-section>

      <q-card-section>
        <q-table :rows="tasks" :columns="columns" row-key="id" flat>
          <template #body-cell-reward="props">
            <q-td :props="props">
              - {{ props.row.dailyTask.reward.gold }} золота
              <br>
              - {{ props.row.dailyTask.reward.mana }} маны
              <br>
              - {{ props.row.dailyTask.reward.inventoryItem.name }} ({{
                props.row.dailyTask.reward.inventoryItem.equipmentType }})
              <br>
              <img v-if="images[props.row.id]" :src="images[props.row.id]" style="width: 48px; height: 48px"
                alt="reward" />
            </q-td>
          </template>

          <template #body-cell-actions="props">
            <q-td :props="props">
              <q-btn v-if="!props.row.completed" color="red" label="Не выполнено" size="sm" />
              <q-btn v-else-if="!props.row.rewardTaken" color="positive" label="Забрать" size="sm"
                @click="collectReward(props.row.dailyTask.id)" />
              <q-btn v-else color="grey" label="Собрано" size="sm" />
            </q-td>
          </template>
        </q-table>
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
      default: "top",
    },
    tasks: {
      type: Array,
      default: []
    }
  },
  emits: ['update:modelValue'],
  mixins: [UserMixin],
  data() {
    return {
      images: {},
      columns: [
        { name: 'name', label: 'Задание', field: row => row.dailyTask.name, align: 'left' },
        { name: 'desc', label: 'Описание', field: row => row.dailyTask.description, align: 'left' },
        { name: 'reward', label: 'Награда', field: row => row.dailyTask.reward, align: 'left' },
        { name: 'actions', label: 'Действия', align: 'center' }
      ]
    }
  },
  watch: {
    tasks: {
      deep: true,
      immediate: true,
      handler() {
        this.preloadImages()
      }
    }
  },
  methods: {
    async collectReward(id) {
      await this.takeReward(id)
      const newTasks = await this.getUserDailyTask()
      this.$emit('update:tasks', newTasks)
    },

    async preloadImages() {
      for (const task of this.tasks) {
        const reward = task.dailyTask.reward.inventoryItem

        if (reward?.image && !this.images[task.id]) {
          this.images[task.id] = await this.getImage(reward.image)
        }
      }
    },
  }
}
</script>
<style lang="scss"></style>