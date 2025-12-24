<template>
    <div class="q-pa-md">
        <div class="q-gutter-y-md" style="width: 50%">
            <q-option-group v-model="panel" inline :options="[
                { label: 'Mails', value: 'mails' },
                { label: 'Alarms', value: 'alarms' },
                { label: 'Movies', value: 'movies' }
            ]" />

            <q-tab-panels v-model="panel" animated class="shadow-2 rounded-borders">
                <q-tab-panel name="mails">
                    <div class="text-h6">Mails</div>
                    <div class="tabs__imgs">
                        <div class="img" v-for="item in items" :key="item.id">
                            <img :src="item.imageUrl" alt="" @click="add(item.id)" />
                        </div>
                    </div>
                </q-tab-panel>

                <q-tab-panel name="alarms">
                    <div class="text-h6">Alarms</div>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </q-tab-panel>

                <q-tab-panel name="movies">
                    <div class="text-h6">Movies</div>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </q-tab-panel>
            </q-tab-panels>
        </div>
    </div>
</template>

<script>
import { ref } from 'vue'
import UserMixin from '../mixins/UserMixin.vue';

export default {
    setup() {
        return {
            panel: ref('mails')
        }
    },
    props: {
        battleId: {
            type: Number,
        },
        items: {
            type: Array,
            default: []
        }
    },
    mixins: [UserMixin],
    methods: {
        async add(characterId) {
            await this.addCharacterToUserBattleMode(this.battleId, characterId)
        }
    }
}
</script>
<style lang="scss">
.tabs__imgs {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: start;
    gap: 20px;

    .img {
        width: 100px;

        img {
            border-radius: 10px;
        }
    }
}
</style>