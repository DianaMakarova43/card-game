<script>
import axios from "axios";

export default {
  name: "UserMixin",
  methods: {
    async registerUser(username, password) {
      try {
        const response = await axios.post(`http://localhost:8080/api/v1/register`, { username, password });
        localStorage.setItem('authToken', username);
        return response.data.user;
      } catch (error) {
        throw error;
      }
    },
    async getInventaryItems() {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get(`http://localhost:8080/api/v1/inventory/user`, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async getCollectItems() {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get(`http://localhost:8080/api/v1/character/user`, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async getCollectItemOne(id) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get(`http://localhost:8080/api/v1/character/user/${id}`, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async equip(characterId, iventId) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.post(`http://localhost:8080/api/v1/character/${characterId}/equip/${iventId}`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async unEquip(characterId, iventId) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.post(`http://localhost:8080/api/v1/character/${characterId}/un-equip/${iventId}`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async mergeCharacters(characterId, foodId) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.post(`http://localhost:8080/api/v1/character/${characterId}/food/${foodId}`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async getImage(image) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get(`http://localhost:8080/api/v1/image/${image}`, {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob' // важно для бинарных данных
        });

        return URL.createObjectURL(response.data);
      } catch (error) {
        console.error('Ошибка при получении изображения:', error);
        throw error;
      }
    },
    async loginUser(username, password) {
      try {
        const response = await axios.post(`http://localhost:8080/api/v1/login`, { username, password });
        const authHeader = response.data.accessToken;
        localStorage.setItem('authToken', authHeader);
        return authHeader
      } catch (error) {
        throw error;
      }
    },

    async refresh() {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.post(`http://localhost:8080/api/v1/daily-task/refresh`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    async takeReward(reward = 1) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.post(`http://localhost:8080/api/v1/daily-task/take-reward/${reward}`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async getUserDailyTask() {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get(`http://localhost:8080/api/v1/daily-task/user`, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    async createBattleSession() {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.post(`http://localhost:8080/api/v1/battle`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async getBattleModes() {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get(`http://localhost:8080/api/v1/battle-mode`, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async getOrCreateUserBattleMode(battleId) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.post(`http://localhost:8080/api/v1/battle-mode/user/${battleId}`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async getUserTaskProgressList(id) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.get(`http://localhost:8080/api/v1/battle-task/user/${id}`, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async addCharacterToUserBattleMode(battleId, characterId) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.post(`http://localhost:8080/api/v1/battle-mode/${characterId}/character/${battleId}`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    async removeCharacterFromUserBattleMode(battleId, characterId) {
      try {
        const token = localStorage.getItem('authToken');
        const response = await axios.delete(`http://localhost:8080/api/v1/battle-mode/${battleId}/character/${characterId}`, {}, { headers: { Authorization: 'Bearer ' + token } });
        return response.data;
      } catch (error) {
        throw error;
      }
    },
  }
}
</script>

<template>

</template>

<style scoped></style>