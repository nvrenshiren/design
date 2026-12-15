import React, { useEffect, useRef, useState } from 'react';
import { Alert, Button, Checkbox, Input, InputNumber, Segmented } from 'antd';
import { ChartColumn, Sparkles, ShoppingBag } from 'lucide-react';

const week = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const measures = {
  阅读量: { unit: '次', values: [380, 646, 572, 690, 816, 581, 452] },
  收藏量: { unit: '次', values: [28, 36, 49, 33, 68, 51, 38] },
};

export function AnalyticsExample() {
  const [metric, setMetric] = useState('阅读量');
  const [missing, setMissing] = useState(false);
  const { values, unit } = measures[metric];
  const peak = Math.max(...values);
  return <section className="tw:tabular-nums">
    <div className="tw:flex tw:items-center tw:justify-between tw:flex-wrap tw:gap-4">
      <h2><ChartColumn />上周内容表现</h2>
      <Segmented aria-label="统计指标" options={Object.keys(measures)} value={metric} onChange={setMetric} />
    </div>
    <p role="status" className="tw:mt-5 tw:mb-6 tw:text-[var(--ds-muted)]">
      {metric}合计　<strong className="tw:text-3xl tw:text-[var(--ds-ink)]">{missing ? '—' : values.reduce((sum, value) => sum + value, 0).toLocaleString('zh-CN')}</strong> {unit}
      {missing && ' · 周三数据缺失，暂不汇总'}
    </p>
    <div className="tw:flex tw:gap-1 tw:mb-6" role="list" aria-label={'每日' + metric}>
      {week.map((day, i) => <div key={day} role="listitem" className="tw:flex-1 tw:flex tw:flex-col tw:items-center tw:gap-2 tw:text-[13px] tw:at-most-480:text-xs">
        <div className="tw:flex tw:flex-col tw:items-center tw:justify-end tw:h-44 tw:gap-2 tw:w-full">
          {missing && i === 2 ? '缺失' : <>{values[i]}
            <span className="tw:bg-[var(--ds-primary)] tw:w-1/2 tw:max-w-12 tw:rounded-t-[5px] tw:h-[var(--column)]" style={{ '--column': (values[i]/peak*80)+'%' }} /></>}
        </div>
        <span className="tw:text-[var(--ds-muted)]">{day}</span>
      </div>)}
    </div>
    <Checkbox checked={missing} onChange={event => setMissing(event.target.checked)}>模拟周三数据缺失</Checkbox>
  </section>;
}

export function CheckoutExample() {
  const [count, setCount] = useState(2);
  const [limited, setLimited] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const invalid = !Number.isInteger(count) || count < 1 || count > 10;
  const shortage = !invalid && limited && count > 1;
  if (confirmed) return <div role="status">
    <Alert showIcon type="success" title="已确认模拟订单" description={`团队版 · ${count} 个席位 · ¥${count * 60}。本次演示未创建真实订单，也不会扣款。`} />
    <Button className="tw:mt-5" onClick={() => setConfirmed(false)}>返回修改</Button>
  </div>;
  return <section>
    <h2><ShoppingBag />确认订阅</h2>
    <div className="tw:my-6 tw:py-6 tw:[border-block:1px_solid_var(--ds-line)] tw:flex tw:justify-between tw:items-center tw:gap-4 tw:flex-wrap">
      <div><strong>逐科团队版 · 单月体验</strong><p className="tw:mt-2 tw:mb-0 tw:text-[var(--ds-muted)]">每席位 ¥60，开通后生效，到期自动结束。</p></div>
      <label>席位数量　<InputNumber min={1} max={10} precision={0} value={count} onChange={setCount} status={invalid || shortage ? 'error' : undefined} /></label>
    </div>
    <Checkbox checked={limited} onChange={event => setLimited(event.target.checked)}>模拟仅剩 1 个席位</Checkbox>
    {(invalid || shortage) && <Alert className="tw:mt-4" type="warning" showIcon title={invalid ? '请选择 1 至 10 个席位' : '仅剩 1 个席位，请调整数量'} />}
    <div className="tw:flex tw:gap-4 tw:items-center tw:justify-end tw:mt-6 tw:flex-wrap">
      <span aria-live="polite">合计　<strong className="tw:text-xl">{invalid ? '—' : '¥'+count * 60}</strong></span>
      <Button type="primary" size="large" disabled={invalid || shortage} onClick={() => setConfirmed(true)}>确认模拟订单</Button>
    </div>
  </section>;
}

export function AssistantExample() {
  const [draft, setDraft] = useState('本周完成了移动端预约页的首轮测试。参与者能顺利选择时段，但不容易找到取消入口。下周将调整预约详情页。');
  const [summary, setSummary] = useState('');
  const [state, setState] = useState('idle');
  const timer = useRef(null);
  const pending = state === 'pending';
  useEffect(() => () => clearTimeout(timer.current), []);
  function generate() {
    setState('pending');
    timer.current = setTimeout(() => {
      setSummary(draft.trim().match(/^[^。！？!?]+[。！？!?]?/)?.[0] || draft.trim());
      setState('done');
    }, 2400);
  }
  return <section>
    <h2><Sparkles />提取摘要</h2>
    <p className="tw:mt-2 tw:mb-5 tw:text-[var(--ds-muted)]">本地演示只提取首句，用于体验等待、中断与确认。未连接模型。</p>
    <label>原文<Input.TextArea className="tw:mt-2" rows={3} maxLength={500} value={draft} readOnly={pending} onChange={event => { setDraft(event.target.value); setState('idle'); }} /></label>
    <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-4 tw:mt-4">
      {pending ? <Button onClick={() => { clearTimeout(timer.current); setState('stopped'); }}>停止生成</Button> :
        <Button type="primary" disabled={!draft.trim()} onClick={generate}>{state === 'idle' ? '生成摘要' : '重新生成'}</Button>}
      <span role="status">{{pending:'正在生成摘要…', done:'请核对并编辑摘要', stopped:'已停止，原文已保留', accepted:'已采用当前摘要'}[state]}</span>
    </div>
    {(state === 'done' || state === 'accepted') && <div className="tw:mt-6">
      <label>摘要<Input.TextArea className="tw:mt-2" value={summary} onChange={event => { setSummary(event.target.value); setState('done'); }} /></label>
      <Button className="tw:mt-3" disabled={!summary.trim() || state === 'accepted'} onClick={() => setState('accepted')}>采用摘要</Button>
    </div>}
  </section>;
}
