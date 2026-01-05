// document.getElementById：通过 id 值获取某个元素
// addEventListener：给这个元素添加 submit 事件
document.getElementById('message').addEventListener('submit', function (event) {
  event.preventDefault(); // 阻止表单的默认提交

  // id 为 success 的盒子是提示框
  // username 和 phone 是用户输入的元素
  // .value 目的是拿到表单里用户输入的值
  // .trim() 去除这个值两侧的多余空个
  // .value.trim() 这样是链式用法
  const successMessage = document.getElementById('success');
  const username = document.getElementById('username').value.trim();
  const phone = document.getElementById('phone').value.trim();

  // 如果没有 username 的值进入此判断
  if (!username) {
    // 给提示框填充文本
    successMessage.innerText = "请输入姓名!";
    // classList 是 js 操控 css 中 class 的方法
    // hide 意味着隐藏，remove 代表去除隐藏，这样提示框就会显示出来
    successMessage.classList.remove('hide');
    // setTimeout 是一个计时器，表示 2000ms 执行此操作
    setTimeout(() => {
      // 把 hide 加回来，提示框又会隐藏
      successMessage.classList.add('hide');
    }, 2000);
    // 没有名字代表输入不合法，直接 return 结束
    return;
  }


  if (!phone) {
    successMessage.innerText = "请输入手机号!";
    successMessage.classList.remove('hide');
    setTimeout(() => {
      successMessage.classList.add('hide');
    }, 2000);
    return;
  }

  // 设置手机号比较规则
  const phonePattern = /^[0-9]{11}$/;  // 匹配11位数字
  // 判断是否满足规则，如果不满足同上
  if (!phonePattern.test(phone)) {
    successMessage.innerText = "请输入有效的11位手机号!";
    successMessage.classList.remove('hide');
    setTimeout(() => {
      successMessage.classList.add('hide');
    }, 2000);
    return;
  }

  // 如果验证通过，显示成功信息
  successMessage.innerHTML = "提交成功!";
  successMessage.classList.remove('hide');

  // 清空表单的 value 值
  document.getElementById('username').value = '';
  document.getElementById('phone').value = '';
  document.getElementById('content').value = '';

  // 2秒后隐藏成功信息
  setTimeout(() => {
    successMessage.classList.add('hide');
  }, 2000);
});