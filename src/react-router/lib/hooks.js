import React from 'react';
import { LocationContext, NavigatorContext } from './context';
export function useLocation() {
    const { location } = React.useContext(LocationContext);
    return location;
}
/**
 * 这是一个自定义hooks
 * 用当前的路径和routes里面的path进行匹配，如果匹配上就渲染对应的element
 */
export function useRoutes(routes) {
    const location = useLocation();
    const { pathname } = location;// / /user /profile
    for (let i = 0; i < routes.length; i++) {
        const route = routes[i]
        if (pathname === route.path) {
            return route.element
        }
    }
}