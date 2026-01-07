import { Routes } from '@angular/router';
import { ApiReactiveForm } from './components/api-reactive-form/api-reactive-form';
import { ControlFlow } from './components/control-flow/control-flow';
import { DataBinding } from './components/data-binding/data-binding';
import { DynamicCssClass } from './components/dynamic-css-class/dynamic-css-class';
import { ReactiveForm } from './components/forms/reactive-form/reactive-form';
import { TemplateForm } from './components/forms/template-form/template-form';
import { Parent as InputParent } from './components/input-output-decorators/input-decorator/parent/parent';
import { Parent as OutputParent } from './components/input-output-decorators/output-decorator/parent/parent';
import { SomePage } from './components/input-output-decorators/together/some-page/some-page';
import { LifeCycle } from './components/life-cycle/life-cycle';
import { Dashboard } from './components/freeprojectapi/dashboard/dashboard';
import { Layout } from './components/freeprojectapi/layout/layout';
import { Login } from './components/freeprojectapi/login/login';
import { NotFound } from './components/not-found/not-found';
import { Pipes } from './components/pipes/pipes';
import { SignalComponent } from './components/signal-component/signal-component';
import { Variables } from './components/variables/variables';
import { Parent as ViewChildParent } from './components/viewchild/parent/parent';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  // {
  //   path: '',
  //   component: App,
  // },
  {
    path: 'variables',
    component: Variables,
  },
  {
    path: 'pipes',
    component: Pipes,
  },
  {
    path: 'data-binding',
    component: DataBinding,
  },
  {
    path: 'signal',
    component: SignalComponent,
  },
  {
    path: 'control-flow',
    component: ControlFlow,
  },
  {
    path: 'dynamic-css-class',
    component: DynamicCssClass,
  },
  {
    path: 'life-cycle',
    component: LifeCycle,
  },
  {
    path: 'input-decorator',
    component: InputParent,
  },
  {
    path: 'output-decorator',
    component: OutputParent,
  },
  {
    path: 'together',
    component: SomePage,
  },
  {
    path: 'viewchild',
    component: ViewChildParent,
  },
  {
    path: 'template-form',
    component: TemplateForm,
  },
  {
    path: 'reactive-form',
    component: ReactiveForm,
  },
  {
    path: 'api-reactive-form',
    component: ApiReactiveForm,
  },
  {
    path: 'freeprojectapi',
    component: Login,
  },
  {
    path: '',
    component: Layout,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: Dashboard,
      },
    ],
  },
  {
    path: '**',
    component: NotFound,
  },
];
