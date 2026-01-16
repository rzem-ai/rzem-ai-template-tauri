import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { invoke } from '@tauri-apps/api/core';

export const useDefaultStore = defineStore('store', {
  state: () => ({
    somevalue: null as String | null,
  }),
  getters: {
    hasString: (state) => !!state.string,
  },
  actions: {
    async doAsync() {
      // const result = await invoke<AnalysisResult>('analyze_style', {
      //   imagePaths: imagePaths.value,
      //   srefCode: String(srefCode.value),
      // });

      this.somevalue = 'async_value';
    },

    doSync() {
      this.somevalue = 'sync_value';
    },
  },
});
