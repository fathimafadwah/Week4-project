import { createTaskDetail } from '../components/taskDetail.js';

export function createDetailPage({ store, router }) {
  const taskDetail = createTaskDetail({ store, router });

  function render(params) {
    taskDetail.render(params);
  }

  function hide() {
    taskDetail.hide();
  }

  return { render, hide };
}