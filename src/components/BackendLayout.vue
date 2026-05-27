<template>
  <div class="backend-Layout">
    <el-container>
     <side-bar />
      <el-container>
        <el-header>
          <nav-bar />
        </el-header>
        <el-main>
          <router-view></ router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup>
import SideBar from './SideBar.vue';
import NavBar from './NavBar.vue';
</script>
<style lang="scss" scoped>
.backend-layout{
  height: 100%;
}
</style>