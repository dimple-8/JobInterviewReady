import { Routes } from '@angular/router';

export const routes: Routes = [
  // {
  //   path:'',
  //   loadComponent: () => import('./app').then(m => m.AppComponent),
  //   children: [
      {
        path: 'learning',
        loadComponent: () => import('./my-learning/my-learning').then(m => m.MyLearning)
      },
      // {
      //   path:'**',
      //   loadComponent: () => import('./app').then(m => m.AppComponent)
      // }

  //   ]
  // }
 
];








// {
//   path: 'learning',
//   loadComponent: () => import('./my-learning/my-learning').then(m => m.MyLearning)
// },
// {
//   path: 'interview',
//   loadComponent: () => import('./my-interview/my-interview').then(m => m.MyInterview)
// },
// {
//   path: 'feedback',
//   loadComponent: () => import('./my-feedback/my-feedback').then(m => m.MyFeedback)
// },
// {
//   path: 'schedule',
//   loadComponent: () => import('./my-schedule/my-schedule').then(m => m.MySchedule)
// },