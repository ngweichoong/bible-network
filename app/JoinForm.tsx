"use client";

import { FormEvent, useState } from "react";

export function JoinForm() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="join-success" role="status">
        <span aria-hidden="true">✓</span>
        <div>
          <strong>报名资料已收到！</strong>
          <p>这是本地测试状态。正式上线后，我们会通过电子邮件发送聚会详情。</p>
        </div>
      </div>
    );
  }

  if (!open) {
    return (
      <button className="yellow-button" type="button" onClick={() => setOpen(true)}>
        我想加入 <span aria-hidden="true">↗</span>
      </button>
    );
  }

  return (
    <form className="join-form" onSubmit={submit}>
      <div className="form-grid">
        <label>
          <span>你的名字</span>
          <input name="name" type="text" placeholder="请输入姓名" autoComplete="name" required />
        </label>
        <label>
          <span>电子邮箱</span>
          <input name="email" type="email" placeholder="name@example.com" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>所在城市或国家</span>
        <input name="location" type="text" placeholder="例如：吉隆坡，马来西亚" autoComplete="country-name" required />
      </label>
      <div className="form-actions">
        <button className="yellow-button" type="submit">提交报名 <span aria-hidden="true">↗</span></button>
        <button className="form-cancel" type="button" onClick={() => setOpen(false)}>取消</button>
      </div>
      <small>本地测试版不会把资料发送到网络。</small>
    </form>
  );
}
