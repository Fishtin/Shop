require('./bootstrap');
import Vue from 'vue';
import axios from 'axios';
import ProductList from './components/ProductList.vue';

window.Vue = Vue;
window.axios = axios;

const app = new Vue({
    el: '#app',
    components: { ProductList }
});