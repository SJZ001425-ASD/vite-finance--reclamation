<template>
  <vFramework :is-scroll="false">
    <div class="infinite-container">
      <div class="infinite-container-body">
        <el-table :data="tableData" height="100%" border style="width: 100%">
          <el-table-column prop="date" label="Date" />
          <el-table-column prop="name" label="Name" />
          <el-table-column prop="address" label="Address" />
        </el-table>
      </div>
    </div>
  </vFramework>
</template>

<script setup>
import vFramework from "@/components/framework";
import { onMounted, ref } from "vue";
const columns = ref([]);
const tableData = ref([]);
const generateData = (columns = [], length = 20, prefix = "row-") => {
  return Array.from({ length }).map((_, rowIndex) => {
    return {
      date: new Date(),
      name: `row - ${rowIndex}`,
      address: `address - ${rowIndex}`,
    };
  });
};
onMounted(() => {
  tableData.value = generateData(200);
});
</script>

<style scoped lang="scss">
.infinite-container {
  padding: 0.5rem;
  box-sizing: border-box;
  height: 100%;
  .infinite-container-body {
    height: 100%;
  }
}
</style>
