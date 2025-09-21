import React from 'react';
import { createBrowserHistory, createHashHistory } from '@remix-run/router';
import { Router } from '../react-router';
// export * from '../react-router';
export { Routes, Route } from '../react-router';

export function BrowserRouter({ children }) {
    //在整个项目中只有一份history实例
    const historyRef = React.useRef(null);
    if (historyRef.current === null) {
        historyRef.current = createBrowserHistory();
    }
    const history = historyRef.current;

    //调用工厂方法，创建浏览器历史对象
    //定义一个状态，获取当前历史对象中的路径
    let [state, setState] = React.useState({
        action: history.action,//执行哪个动作到达此路径的 pushState=>PUSH popState=>POP
        location: history.location//当前路径
    });
    //给history添加监听函数，当浏览器的路径发生变化的时候，会执行setState,并传递最新的路径
    //并重新渲染路由容器组件
    React.useLayoutEffect(() => history.listen(setState), [history]);
    return (
        <Router
            children={children}
            location={state.location}
            navigationType={state.action}
            navigator={history}
        />
    )
}

export function HashRouter({ children }) {
    //在整个项目中只有一份history实例
    const historyRef = React.useRef(null);
    if (historyRef.current === null) {
        historyRef.current = createHashHistory();
    }
    const history = historyRef.current;
    //调用工厂方法，创建浏览器历史对象
    //定义一个状态，获取当前历史对象中的路径
    let [state, setState] = React.useState({
        action: history.action,//执行哪个动作到达此路径的 pushState=>PUSH popState=>POP
        location: history.location//当前路径
    });
    //给history添加监听函数，当浏览器的路径发生变化的时候，会执行setState,并传递最新的路径
    //并重新渲染路由容器组件
    React.useLayoutEffect(() => history.listen(setState), [history]);
    return (
        <Router
            children={children}
            location={state.location}
            navigationType={state.action}
            navigator={history}
        />
    )
}
