import { scenarios } from '../scenarios.mjs';
import { BrandCover, FoundationLinks } from './BrandArtwork.jsx';
import { ArrowUpRight, Layers, PanelsTopLeft, CodeXml, Blocks } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { App, Avatar, Button, Checkbox, ConfigProvider, Drawer, Empty, Form, Input, Modal, Progress, Segmented, Select, Space, Tag, theme } from 'antd';
import { ArrowRightOutlined, CheckCircleOutlined, FileTextOutlined, FolderOpenOutlined, PauseCircleOutlined, PlayCircleOutlined, PlusOutlined, TeamOutlined } from '@ant-design/icons';
import { createCohesionTheme, themeSource } from '../../../theme/create-theme.mjs';
import { useFocusReturn } from '../useFocusReturn.js';

function ProductPreview({ mode, stopped }) {
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const [scene, setScene] = useState('content');
  const [previewing, setPreviewing] = useState(false);
  const [projects, setProjects] = useState([{ name: '品牌体验更新', done: true, label: '待开始' }, { name: '新产品上线准备', done: false, label: '进行中' }, { name: '组件规范整理', done: false, label: '待开始' }]);
  const [createOpen, setCreateOpen] = useState(false), [reading, setReading] = useState(false), [booking, setBooking] = useState(false);
  const readingTrigger = useRef(null);
  const afterReadingChange = useFocusReturn(reading, readingTrigger);
  const [projectForm] = Form.useForm(), [bookingForm] = Form.useForm();
  const completed = projects.filter(project => project.done).length;
  const productAccents = mode === 'light' ? themeSource.brand.productAccents.light : null;
  const contentAccentStyle = {
    '--ds-example-border': token.colorBorderSecondary,
    '--ds-example-bg': token.colorBgContainer,
    '--ds-example-muted': token.colorTextSecondary,
    '--ds-product-cyan': productAccents?.cyan.ink ?? token.colorPrimary,
    '--ds-product-cyan-wash': productAccents?.cyan.wash ?? token.colorPrimaryBg,
    '--ds-product-lime': productAccents?.lime.ink ?? token.colorPrimary,
    '--ds-product-lime-wash': productAccents?.lime.wash ?? token.colorPrimaryBg,
  };
  return <div className="ds-product-preview tw:min-w-0 tw:border tw:border-solid tw:border-[var(--ds-line)] tw:rounded-[14px] tw:bg-[var(--ds-bg)] tw:overflow-hidden" style={contentAccentStyle}>
    <div className="ds-product-scenes tw:p-[20px_24px_0] tw:at-most-767:px-4 tw:at-most-360:[&_.ant-segmented-item-label]:px-2"><Segmented block aria-label="预览业务场景" value={scene} onChange={setScene} options={[{ label: '工具', value: 'tool', icon: <FolderOpenOutlined /> }, { label: '内容', value: 'content', icon: <FileTextOutlined /> }, { label: '服务', value: 'service', icon: <TeamOutlined /> }]} /></div>
    <div className="ds-product-body tw:p-[24px_24px_20px] tw:min-h-[346px] tw:at-most-1250:p-5 tw:at-most-767:min-h-[330px] tw:at-most-767:px-4">
      {scene === 'tool' && <>
        <div className="ds-product-title tw:flex tw:justify-between tw:items-center tw:gap-4 tw:mb-6 tw:[&_h3]:[font-size:18px] tw:[&_h3]:leading-[1.5] tw:[&_h3]:m-[0_0_4px] tw:[&_h3]:[font-weight:var(--ds-strong)] tw:[&_p]:[font-size:12px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:mb-0 tw:at-most-767:[&_h3]:[font-size:17px] tw:at-most-767:[&_.ant-avatar-group]:hidden"><div><h3>你好，设计团队</h3><p>项目协作示例</p></div><Avatar.Group size="small"><Avatar>林</Avatar><Avatar>陈</Avatar><Avatar>周</Avatar></Avatar.Group></div>
        <div className="ds-mini-progress tw:grid tw:[grid-template-columns:1fr_auto] tw:gap-x-4 tw:[font-size:12px] tw:pb-2 tw:[&_strong]:font-medium tw:[&_strong]:tabular-nums tw:[&_.ant-progress]:[grid-column:1_/_-1]"><span>本周项目</span><strong>{completed} / {projects.length}</strong><Progress percent={Math.round(completed / projects.length * 100)} showInfo={false} size="small" strokeColor={token.colorPrimary} /></div>
        <div className="ds-project-list">{projects.map((project, index) => <div className="ds-project-row tw:min-h-[46px] tw:p-[10px_0] tw:flex tw:gap-2 tw:justify-between tw:items-center tw:[border-bottom:1px_solid_var(--ds-line)] tw:[&_.ant-checkbox-wrapper]:min-w-0 tw:[&_.ant-checkbox-wrapper]:[flex:1] tw:[&_.ant-tag]:m-0 tw:[&_.ant-tag]:[font-size:11px] tw:[&_.ant-tag]:whitespace-nowrap" key={`${project.name}-${index}`}><Checkbox checked={project.done} onChange={event => setProjects(values => values.map((item, i) => i === index ? { ...item, done: event.target.checked } : item))}>{project.name}</Checkbox><Tag color={project.done ? 'success' : index === 1 ? 'processing' : undefined}>{project.done ? '已完成' : project.label}</Tag></div>)}</div>
        <div className="ds-product-bottom tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mt-5 tw:[&_>_span]:[font-size:11px] tw:[&_>_span]:text-[var(--ds-muted)] tw:at-most-1250:[&_>_span]:max-w-[13ch] tw:at-most-767:[&_>_span]:max-w-[15ch] tw:at-most-360:items-end tw:at-most-360:[&_>_span]:[font-size:10px] tw:at-most-360:[&_>_span]:max-w-[13ch]"><span>已完成 {completed} 个项目</span><Button type="primary" icon={<PlusOutlined />} onClick={() => { projectForm.resetFields(); setCreateOpen(true); }}>创建项目</Button></div>
      </>}
      {scene === 'content' && <>
        <header className="ds-product-title tw:flex tw:justify-between tw:items-end tw:gap-4 tw:mb-4 tw:[&_h3]:[font-size:18px] tw:[&_h3]:leading-[1.45] tw:[&_h3]:m-[0_0_3px] tw:[&_h3]:[font-weight:var(--ds-strong)] tw:[&_p]:[font-size:12px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:mb-0 tw:at-most-767:items-start">
          <div><h3>内容现场</h3><p>声音、影像与观点，各有自己的节奏。</p></div>
          <span className="tw:shrink-0 tw:text-[var(--ds-muted)] tw:[font-size:12px] tw:[letter-spacing:.08em] tw:[font-variant-numeric:tabular-nums]">交互示例</span>
        </header>
        <article className="ds-editorial-feature tw:grid tw:[grid-template-columns:minmax(0,1.05fr)_minmax(170px,.95fr)] tw:gap-4 tw:items-stretch tw:min-w-0 tw:p-[14px] tw:rounded-[12px] tw:overflow-hidden tw:[border:1px_solid_var(--ds-example-border)] tw:[background:linear-gradient(135deg,color-mix(in_srgb,var(--ds-product-cyan-wash)_76%,var(--ds-example-bg)),var(--ds-example-bg)_68%)] tw:at-most-1100:[grid-template-columns:1fr] tw:at-most-1100:gap-3">
          <div className="ds-editorial-copy tw:min-w-0 tw:flex tw:items-start tw:flex-col tw:justify-center tw:p-[4px_3px] tw:[&_h4]:[font-size:22px] tw:[&_h4]:leading-[1.43] tw:[&_h4]:[letter-spacing:-.025em] tw:[&_h4]:font-semibold tw:[&_h4]:m-[12px_0_7px] tw:[&_p]:[font-size:12px] tw:[&_p]:leading-[1.75] tw:[&_p]:text-[var(--ds-example-muted)] tw:[&_p]:m-0 tw:at-most-767:[&_h4]:[font-size:21px]">
            <Tag className="tw:m-0! tw:[font-size:12px]! tw:[line-height:20px]! tw:px-[8px]! tw:text-[var(--ds-product-cyan)]! tw:bg-[var(--ds-product-cyan-wash)]! tw:border-transparent!">专题 · 媒体观察</Tag>
            <h4>让声音，拥有<br className="tw:at-most-767:hidden" />看得见的节奏。</h4>
            <p>从现场、灵感到数据，让每种表达都有自己的空间。</p>
            <div className="ds-editorial-byline tw:flex tw:flex-wrap tw:items-center tw:gap-[7px] tw:mt-3 tw:text-[var(--ds-example-muted)] tw:[font-size:12px]"><span>逐科编辑部</span><span aria-hidden="true">·</span><span>8 分钟阅读</span></div>
            <div className="ds-editorial-player tw:flex tw:items-center tw:gap-2 tw:mt-4 tw:w-full">
              <Button type="text" size="small" className="tw:shrink-0 tw:px-0! tw:[font-size:12px]! tw:text-[var(--ds-product-cyan)]! tw:at-most-767:min-h-11" icon={previewing ? <PauseCircleOutlined /> : <PlayCircleOutlined />} aria-pressed={previewing} onClick={() => setPreviewing(value => !value)}>{previewing ? '暂停演示' : '播放演示'}</Button>
              <div className="tw:flex tw:items-center tw:gap-[2px] tw:flex-1 tw:h-6" aria-hidden="true">
                {Array.from({ length: 18 }, (_, index) => <span key={index} className={`tw:flex-1 tw:rounded-full tw:bg-[var(--ds-product-cyan)] tw:[height:var(--ds-signal-bar-height)] ${previewing && index < 7 ? 'tw:opacity-90' : 'tw:opacity-25'} ${stopped ? 'tw:transition-none' : 'tw:transition-opacity tw:duration-[280ms] tw:motion-reduce:transition-none'}`} style={{ '--ds-signal-bar-height': `${5 + ((index * 7) % 14)}px` }} />)}
              </div>
            </div>
            <div className="ds-editorial-actions tw:flex tw:items-center tw:gap-3 tw:mt-2 tw:flex-wrap"><Button ref={readingTrigger} type="link" className="tw:px-0! tw:font-medium! tw:at-most-767:min-h-11" onClick={() => setReading(true)}>阅读全文 <ArrowRightOutlined /></Button><span className="tw:text-[var(--ds-example-muted)] tw:[font-size:12px]" role="status" aria-live="polite">{previewing ? '波形状态演示中' : '短片与专题示例'}</span></div>
          </div>
          <figure className="ds-editorial-art tw:relative tw:min-h-[206px] tw:m-0 tw:overflow-hidden tw:rounded-[9px] tw:bg-[#102A28] tw:at-most-767:order-first tw:at-most-767:min-h-[156px]">
            <img src="./dist/graphics/cohesion-signal.svg" alt="" aria-hidden="true" className="tw:absolute tw:inset-0 tw:size-full tw:object-cover" />
          </figure>
        </article>
        <div className="ds-editorial-related tw:grid tw:[grid-template-columns:repeat(2,minmax(0,1fr))] tw:gap-3 tw:mt-3 tw:at-most-360:[grid-template-columns:1fr]">
          <article className="tw:min-w-0 tw:p-[10px_12px] tw:rounded-[9px] tw:bg-[var(--ds-product-cyan-wash)] tw:[border-top:2px_solid_var(--ds-product-cyan)]"><span className="tw:block tw:text-[var(--ds-product-cyan)] tw:[font-size:12px] tw:mb-1">影像观察 · 04 min</span><h4 className="tw:m-0 tw:[font-size:12px] tw:leading-[1.55]">留一点空间，让画面自己说话</h4></article>
          <article className="tw:min-w-0 tw:p-[10px_12px] tw:rounded-[9px] tw:bg-[var(--ds-product-lime-wash)] tw:[border-top:2px_solid_var(--ds-product-lime)]"><span className="tw:block tw:text-[var(--ds-product-lime)] tw:[font-size:12px] tw:mb-1">声音与设计 · 06 min</span><h4 className="tw:m-0 tw:[font-size:12px] tw:leading-[1.55]">从一段频率，读出内容的情绪</h4></article>
        </div>
      </>}
      {scene === 'service' && <><div className="ds-product-title tw:flex tw:justify-between tw:items-center tw:gap-4 tw:mb-6 tw:[&_h3]:[font-size:18px] tw:[&_h3]:leading-[1.5] tw:[&_h3]:m-[0_0_4px] tw:[&_h3]:[font-weight:var(--ds-strong)] tw:[&_p]:[font-size:12px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:mb-0 tw:at-most-767:[&_h3]:[font-size:17px] tw:at-most-767:[&_.ant-avatar-group]:hidden"><div><h3>预约咨询</h3><p>选择服务和时间，再确认预约信息。</p></div></div><div className="ds-service-offer tw:flex tw:gap-4 tw:items-center tw:mb-6 tw:p-[20px_0] tw:[border-block:1px_solid_var(--ds-line)] tw:[&_h4]:[font-size:16px] tw:[&_h4]:m-[0_0_5px] tw:[&_p]:[font-size:12px] tw:[&_p]:text-[var(--ds-muted)] tw:[&_p]:m-[0_0_10px] tw:[&_.ant-tag]:[font-size:11px] tw:[&_.ant-tag]:m-0"><span className="ds-service-icon tw:[place-items:center] tw:shrink-0 tw:flex tw:items-center tw:justify-center tw:size-[50px] tw:rounded-[12px] tw:bg-[var(--ds-primary-bg)] tw:text-[var(--ds-primary)] tw:[font-size:24px]"><TeamOutlined /></span><div><h4>产品体验咨询</h4><p>30 分钟线上沟通 · 服务流程演示</p><Space size={6} wrap><Tag>预约确认</Tag><Tag>进度提醒</Tag><Tag>可修改时间</Tag></Space></div></div><div className="ds-service-checks tw:flex tw:gap-4 tw:[font-size:12px] tw:text-[var(--ds-muted)] tw:mb-6 tw:[&_.anticon]:text-[var(--ds-primary)] tw:at-most-360:flex-col tw:at-most-360:gap-2"><span><CheckCircleOutlined /> 选择合适的时间</span><span><CheckCircleOutlined /> 确认你的预约信息</span></div><Button type="primary" size="large" block onClick={() => { bookingForm.resetFields(); setBooking(true); }}>体验预约流程</Button></>}
    </div>
    <Modal open={createOpen} title="创建演示项目" okText="创建项目" cancelText="取消" onCancel={() => setCreateOpen(false)} onOk={() => projectForm.submit()} destroyOnHidden><Form form={projectForm} layout="vertical" onFinish={({ name }) => { setProjects(items => [...items, { name: name.trim(), done: false, label: '待开始' }]); setCreateOpen(false); message.success('项目已添加到当前演示列表'); }}><Form.Item name="name" label="项目名称" rules={[{ required: true, whitespace: true, message: '请输入项目名称' }, { max: 24, message: '项目名称最多 24 个字' }]}><Input placeholder="例如 移动端体验优化…" autoComplete="off" maxLength={24} /></Form.Item></Form></Modal>
    <Drawer afterOpenChange={afterReadingChange} title="设计观察 · 示例文章" open={reading} onClose={() => setReading(false)} size={480} destroyOnHidden><div className="ds-article-reader tw:leading-[1.9] tw:[&_h2]:[font-size:28px] tw:[&_h2]:leading-[1.5] tw:[&_h2]:m-[24px_0] tw:[&_h3]:mt-8"><Tag>演示内容</Tag><h2>让声音，拥有看得见的节奏。</h2><p>听众拖动播放进度时，波形的高度提示音量变化，已播放的部分用更深的颜色标记。</p><h3>分清进度与音量</h3><p>一段几乎没有声音的录音也在向前播放。时间标签和进度条需要独立于音量变化，让听众随时能定位到同一秒。</p><h3>让变化可理解</h3><p>动效说明信息从哪里来、接下来会去哪里。成功反馈确认结果，错误文案给出下一步。浅深主题与不同密度下，这些关系保持一致。</p></div></Drawer>
    <Modal open={booking} title="体验预约流程" okText="确认演示预约" cancelText="取消" onCancel={() => setBooking(false)} onOk={() => bookingForm.submit()} destroyOnHidden><Form form={bookingForm} layout="vertical" onFinish={() => { setBooking(false); message.success('演示预约已确认，不会提交到真实服务'); }}><Form.Item label="称呼" name="name" rules={[{ required: true, whitespace: true, message: '请填写你的称呼' }]}><Input autoComplete="off" placeholder="例如 林同学…" /></Form.Item><Form.Item label="意向时段" name="time" rules={[{ required: true, message: '请选择意向时段' }]}><Select placeholder="选择一个演示时段" options={[{ value: 'morning', label: '上午 10:00–10:30' }, { value: 'afternoon', label: '下午 14:00–14:30' }]} /></Form.Item><p className="ds-muted tw:[font-size:13px] tw:leading-[1.7] tw:text-[var(--ds-muted)]">此处仅演示交互，不产生真实预约。</p></Form></Modal>
    </div>;
}

function ThemeSample({ mode, compact, stopped }) {
  return <ConfigProvider theme={{ ...createCohesionTheme({ mode, compact, reducedMotion: stopped }), inherit: false }}><App component={false}><ThemeSampleBody mode={mode} /></App></ConfigProvider>;
}
function ThemeSampleBody({ mode }) {
  const { token } = theme.useToken(), { message } = App.useApp();
  return <div className="ds-theme-sample tw:bg-[var(--sample-bg)] tw:text-[var(--sample-text)] tw:border-[var(--sample-line)] tw:p-7 tw:border tw:border-solid tw:rounded-[12px] tw:[&_h3]:[font-size:22px] tw:[&_h3]:mb-3 tw:[&_p]:[font-size:13px] tw:[&_p]:leading-[1.8] tw:[&_p]:mb-6 tw:at-most-767:p-6" style={{ "--sample-bg": token.colorBgContainer, "--sample-text": token.colorText, "--sample-line": token.colorBorderSecondary, "--sample-muted": token.colorTextSecondary }}><div className="ds-theme-sample-heading tw:flex tw:justify-between tw:items-center tw:gap-3 tw:mb-9 tw:[font-size:12px]"><span>{mode === 'light' ? '浅色主题' : '深色主题'}</span><Tag>{mode === 'light' ? '明亮环境' : '低光环境'}</Tag></div><h3>项目设置</h3><p className="tw:text-[var(--sample-muted)]">保存当前设置，查看对应主题下的消息反馈。</p><Space wrap><Button type="primary" onClick={() => message.success('组件交互保持一致')}>保存更改</Button><Button onClick={() => message.info('次要操作使用中性层级')}>次要操作</Button><Tag color="success">已同步</Tag></Space></div>;
}

export default function Overview({ compact, stopped, mode = 'light' }) {
  return <div className="ds-overview tw:[&>section]:mt-10 tw:[&>section>h2]:text-[24px] tw:[&>section>h2]:font-semibold tw:[&>section>h2]:leading-[1.4] tw:[&>section>h2]:mb-5 tw:at-most-767:[&>section]:mt-8 tw:at-most-767:[&>section>h2]:text-[21px] tw:at-most-767:[&>section>h2]:mb-4">
    <BrandCover />
    <FoundationLinks />
    <section className="ds-product-families">
      <h2>产品场景</h2>
      <div className="tw:grid tw:grid-cols-[.84fr_1.16fr] tw:gap-9 tw:at-most-1250:gap-6 tw:at-most-1250:grid-cols-[.73fr_1.27fr] tw:at-most-900:grid-cols-1 tw:items-start">
        <div>
          <p className="tw:mb-4 tw:text-[var(--ds-muted)] tw:leading-7">按用户要完成的任务选择场景，查看布局建议、组件用法和异常处理。</p>
          <div className="tw:grid tw:grid-cols-2 tw:gap-x-5 tw:at-most-1250:gap-x-3 tw:at-most-1250:grid-cols-1 tw:at-most-900:grid-cols-2 tw:at-most-360:grid-cols-1">
            {scenarios.map(({ id, title, icon: Icon }) => <a key={id} href={'#patterns?tab='+id} className="tw:flex tw:gap-2.5 tw:items-center tw:text-[var(--ds-ink)] tw:py-5 tw:[border-bottom:1px_solid_var(--ds-line)] tw:hover:text-[var(--ds-primary)] tw:at-most-1250:py-3">
              <Icon size={17} aria-hidden="true" className="tw:text-[var(--ds-primary)]" />{title}<ArrowUpRight className="tw:ml-auto tw:text-[var(--ds-muted)]" size={15} />
            </a>)}
          </div>
          <a className="tw:inline-flex tw:gap-2 tw:items-center tw:mt-6 tw:min-h-11" href="./platforms.md" target="_blank" rel="noreferrer"><PanelsTopLeft size={17} /> 跨端适配规范 <ArrowUpRight size={15} /></a>
        </div>
        <ProductPreview mode={mode} stopped={stopped} />
      </div>
    </section>
    <section>
      <h2>组件体系</h2>
      <div className="tw:grid tw:grid-cols-2 tw:gap-5 tw:at-most-767:grid-cols-1 tw:at-most-767:gap-4">
        {[
          ['components', 'Ant Design', '预设算法与组件状态，支持舒适和紧凑两种密度。', Blocks],
          ['shadcn', 'shadcn/ui', '基于 Radix 的源码组件与 43 项交互动效示例。', Layers]
        ].map(([id, title, copy, Icon]) =>
          <a key={id} href={'#'+id} className="tw:flex tw:items-center tw:gap-5 tw:p-6 tw:rounded-[14px] tw:border tw:border-solid tw:border-[var(--ds-line)] tw:bg-[var(--ds-bg)] tw:text-[var(--ds-ink)] tw:hover:border-[var(--ant-token-color-primary-border)] tw:transition-colors tw:at-most-1250:p-5 tw:at-most-1250:gap-3">
            <Icon size={28} className="tw:text-[var(--ds-primary)]" aria-hidden="true" />
            <div><h3 className="tw:text-[19px] tw:mb-1">{title}</h3><p className="tw:text-[var(--ds-muted)] tw:m-0 tw:text-sm tw:leading-6">{copy}</p></div>
            <ArrowUpRight size={18} className="tw:ml-auto tw:text-[var(--ds-muted)]" />
          </a>)}
      </div>
    </section>
    <section>
      <h2>明暗主题对照</h2>
      <div className="ds-theme-comparison tw:grid tw:grid-cols-2 tw:gap-5 tw:at-most-767:grid-cols-1">
        {['light','dark'].map(value => <ThemeSample key={value} mode={value} compact={compact} stopped={stopped} />)}
      </div>
    </section>
    <section className="tw:flex tw:items-center tw:justify-between tw:gap-5 tw:flex-wrap tw:pt-8 tw:[border-top:1px_solid_var(--ds-line)]">
      <div><h2 className="tw:text-xl tw:mb-2">在项目中使用逐科主题</h2><p className="tw:text-[var(--ds-muted)] tw:m-0">获取主题配置、设计变量与 React 接入示例。</p></div>
      <Button size="large" href="#integration" icon={<CodeXml size={17} />}>工程接入</Button>
    </section>
  </div>;
}
