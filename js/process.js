/**
 * 依次顺序执行一系列任务
 * 所有任务全部完成后可以得到每个任务的执行结果
 * 需要返回两个方法，start用于启动任务，pause用于暂停任务
 * 每个任务具有原子性，即任务执行过程中不能被中断，只能在两个任务之间进行暂停
 * @param {Array<Function>} tasks 任务数组，每个任务是一个返回Promise的函数
 * @returns {{start: Function, pause: Function}} 返回一个对象，包含start和pause方法
 */

function createTaskRunner(...tasks) {
  let isRunning = false;
  let currentIndex = 0;
  let results = [];

  return {
    async start() {
      if (isRunning) {
        console.log("任务正在执行中...");
        return;
      }
      isRunning = true;

      while (currentIndex < tasks.length && isRunning) {
        const currentTask = tasks[currentIndex];
        const r = await currentTask();
        results.push(r);
        currentIndex++;
      }

      // 如果所有任务都已完成，重置状态和当前索引，以便可以重新启动任务
      if (currentIndex >= tasks.length) {
        isRunning = false;
        currentIndex = 0;
      }

      return results;
    },

    pause() {
      if (!isRunning) {
        console.log("当前没有正在执行的任务");
        return results;
      }
      isRunning = false;
      console.log("任务已暂停");
      return results;
    },
  };
}

const taskRunner = createTaskRunner(
  () => new Promise((resolve) => setTimeout(() => resolve("任务1完成"), 1000)),
  () => new Promise((resolve) => setTimeout(() => resolve("任务2完成"), 1000)),
  () => new Promise((resolve) => setTimeout(() => resolve("任务3完成"), 1000)),
);

(async () => {
  const result = await taskRunner.start();
  console.log(result);
})();

setTimeout(() => {
  taskRunner.pause();
}, 1500);
