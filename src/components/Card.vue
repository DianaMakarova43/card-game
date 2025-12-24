<template>
    <div class="row items-center justify-center gap-20" style="height: inherit;">
        <q-card class="my-card">
            <q-card-section horizontal>
                <div class="card-image" :class="rarityClass">
                    <img :src="data.imageUrl" alt="" />
                </div>

                <q-card-section>
                    <h5 class="my-card__heading">Характеристики персонажа:</h5>
                    Персонаж - {{ data.name }} <br />
                    Уровень - {{ data.level }} <br />
                    ХП - {{ data.hp }} <br />
                    Тип фракции - {{ data.fractionType }} <br />
                    Редкость - {{ data.rarityType }} <br />
                    Скорость - {{ data.speed }}
                </q-card-section>
            </q-card-section>

            <q-separator />

            <h5 class="my-card__heading">{{ data.equipments.length ? 'У персонажа имеется:' : 'У персонажа нет вещей' }}
            </h5>
            <q-card-actions>
                <div class="card__imgs">
                    <div class="img" v-for="item in data.equipments">
                        <img :src="item.imageUrl" alt="" @click="deleteIvent(data.id, item.id)">
                    </div>
                </div>
            </q-card-actions>
        </q-card>
        <q-card class="my-card q-card__section--vert">
            <h5 class="my-card__heading">Твой инвентарь:</h5>
            <q-card-section horizontal>
                <div class="card__imgs">
                    <div class="img" v-for="item in ivent">
                        <img :src="item.imageUrl" alt="" @click="addIvent(data.id, item.id)">
                    </div>
                </div>

            </q-card-section>
        </q-card>
    </div>
</template>

<script>
import UserMixin from '../mixins/UserMixin.vue';

export default {
    props: {
        data: Object,
        ivent: Array
    },
    mixins: [UserMixin],
    computed: {
        rarityClass() {
            switch (this.data.rarityType?.toLowerCase()) {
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

    },
    methods: {
        async deleteIvent(characterId, iventId) {
            await this.unEquip(characterId, iventId);
            this.$emit('refresh-character', characterId);
        },

        async addIvent(characterId, iventId) {
            await this.equip(characterId, iventId);
            this.$emit('refresh-character', characterId);
        },
    }
};
</script>

<style lang="scss">
.my-card {
    width: 100%;
    max-width: 500px;

    &__heading {
        margin: 10px 0;
        text-align: center;
    }

    .card-image {
        position: relative;
        width: 220px;
        margin: 30px;
        overflow: hidden;
        margin-right: 16px;
        border-radius: 20px !important;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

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

    .q-card__actions {
        padding: 20px !important;
        justify-content: center !important;
    }

    .card {
        &__imgs {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: center;
            gap: 20px;

            .img {

                img {
                    width: 50px;
                    margin: auto;
                    cursor: pointer;
                }
            }
        }
    }
}
</style>
