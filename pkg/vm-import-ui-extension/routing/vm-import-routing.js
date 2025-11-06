import { RouteConfig } from 'vue-router';
import VmImportOverview from '../pages/index.vue';
import ListResource from '@shell/pages/c/_cluster/_product/_resource/index.vue';
import CreateResource from '@shell/pages/c/_cluster/_product/_resource/create.vue';
import ViewResource from '@shell/pages/c/_cluster/_product/_resource/_id.vue';
import ViewNsResource from '@shell/pages/c/_cluster/_product/_resource/_namespace/_id.vue';

const routes: RouteConfig[] = [
  {
    name:      'vm-import-c-cluster-product',
    path:      '/c/:cluster/:product',
    component: VmImportOverview,
  },
  {
    name:      'vm-import-c-cluster-product-resource',
    path:      '/c/:cluster/:product/:resource',
    component: ListResource,
  },
  {
    name:      'vm-import-c-cluster-product-resource-create',
    path:      '/c/:cluster/:product/:resource/create',
    component: CreateResource,
  },
  {
    name:      'vm-import-c-cluster-product-resource-id',
    path:      '/c/:cluster/:product/:resource/:id',
    component: ViewResource,
  },
  {
    name:      'vm-import-c-cluster-product-resource-namespace-id',
    path:      '/c/:cluster/:product/:resource/:namespace/:id',
    component: ViewNsResource,
  }
];

export default routes;
