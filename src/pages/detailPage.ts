import { createTaskDetail } from '@components/taskDetail.js';

type DetailPageDependencies = Parameters<typeof createTaskDetail>[0];

export function createDetailPage({ store, router }: DetailPageDependencies) {
  const taskDetail = createTaskDetail({ store, router });

  function render(params: { id: string }) {
    taskDetail.render(params);
  }

  function hide() {
    taskDetail.hide();
  }

  return { render, hide };
}