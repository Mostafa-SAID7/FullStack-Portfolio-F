declare module 'framer-motion' {
  import * as React from 'react';
  
  export interface MotionProps {
    initial?: any;
    animate?: any;
    exit?: any;
    transition?: any;
    whileHover?: any;
    whileTap?: any;
    whileFocus?: any;
    whileInView?: any;
    viewport?: any;
    variants?: any;
    drag?: any;
    dragConstraints?: any;
    dragElastic?: any;
    dragMomentum?: any;
    dragTransition?: any;
    layout?: any;
    layoutId?: any;
    onAnimationStart?: any;
    onAnimationComplete?: any;
    onUpdate?: any;
    onDrag?: any;
    onDragStart?: any;
    onDragEnd?: any;
    onDirectionLock?: any;
    onDragTransitionEnd?: any;
    onHoverStart?: any;
    onHoverEnd?: any;
    onTap?: any;
    onTapStart?: any;
    onTapCancel?: any;
    onPan?: any;
    onPanStart?: any;
    onPanEnd?: any;
    onViewportEnter?: any;
    onViewportLeave?: any;
  }

  export interface HTMLMotionProps<T = any> extends React.HTMLAttributes<T>, MotionProps {
    className?: string;
    style?: React.CSSProperties;
    onClick?: React.MouseEventHandler<T>;
    href?: string;
    target?: string;
    rel?: string;
    src?: string;
    alt?: string;
    title?: string;
  }

  export const motion: {
    div: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
    span: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLSpanElement> & React.RefAttributes<HTMLSpanElement>>;
    button: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLButtonElement> & React.RefAttributes<HTMLButtonElement>>;
    a: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLAnchorElement> & React.RefAttributes<HTMLAnchorElement>>;
    img: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLImageElement> & React.RefAttributes<HTMLImageElement>>;
    p: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>>;
    h1: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>>;
    h2: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>>;
    h3: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>>;
    h4: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>>;
    h5: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>>;
    h6: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLHeadingElement> & React.RefAttributes<HTMLHeadingElement>>;
    ul: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLUListElement> & React.RefAttributes<HTMLUListElement>>;
    ol: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLOListElement> & React.RefAttributes<HTMLOListElement>>;
    li: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLLIElement> & React.RefAttributes<HTMLLIElement>>;
    section: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLElement> & React.RefAttributes<HTMLElement>>;
    article: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLElement> & React.RefAttributes<HTMLElement>>;
    header: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLElement> & React.RefAttributes<HTMLElement>>;
    footer: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLElement> & React.RefAttributes<HTMLElement>>;
    nav: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLElement> & React.RefAttributes<HTMLElement>>;
    main: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLElement> & React.RefAttributes<HTMLElement>>;
    aside: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLElement> & React.RefAttributes<HTMLElement>>;
    form: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLFormElement> & React.RefAttributes<HTMLFormElement>>;
    input: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLInputElement> & React.RefAttributes<HTMLInputElement>>;
    textarea: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTextAreaElement> & React.RefAttributes<HTMLTextAreaElement>>;
    select: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLSelectElement> & React.RefAttributes<HTMLSelectElement>>;
    option: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLOptionElement> & React.RefAttributes<HTMLOptionElement>>;
    label: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLLabelElement> & React.RefAttributes<HTMLLabelElement>>;
    fieldset: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLFieldSetElement> & React.RefAttributes<HTMLFieldSetElement>>;
    legend: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLLegendElement> & React.RefAttributes<HTMLLegendElement>>;
    table: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableElement> & React.RefAttributes<HTMLTableElement>>;
    thead: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableSectionElement> & React.RefAttributes<HTMLTableSectionElement>>;
    tbody: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableSectionElement> & React.RefAttributes<HTMLTableSectionElement>>;
    tfoot: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableSectionElement> & React.RefAttributes<HTMLTableSectionElement>>;
    tr: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableRowElement> & React.RefAttributes<HTMLTableRowElement>>;
    td: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableCellElement> & React.RefAttributes<HTMLTableCellElement>>;
    th: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableCellElement> & React.RefAttributes<HTMLTableCellElement>>;
    caption: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableCaptionElement> & React.RefAttributes<HTMLTableCaptionElement>>;
    colgroup: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableColElement> & React.RefAttributes<HTMLTableColElement>>;
    col: React.ForwardRefExoticComponent<HTMLMotionProps<HTMLTableColElement> & React.RefAttributes<HTMLTableColElement>>;
    svg: React.ForwardRefExoticComponent<HTMLMotionProps<SVGSVGElement> & React.RefAttributes<SVGSVGElement>>;
    path: React.ForwardRefExoticComponent<HTMLMotionProps<SVGPathElement> & React.RefAttributes<SVGPathElement>>;
    circle: React.ForwardRefExoticComponent<HTMLMotionProps<SVGCircleElement> & React.RefAttributes<SVGCircleElement>>;
    rect: React.ForwardRefExoticComponent<HTMLMotionProps<SVGRectElement> & React.RefAttributes<SVGRectElement>>;
    line: React.ForwardRefExoticComponent<HTMLMotionProps<SVGLineElement> & React.RefAttributes<SVGLineElement>>;
    polyline: React.ForwardRefExoticComponent<HTMLMotionProps<SVGPolylineElement> & React.RefAttributes<SVGPolylineElement>>;
    polygon: React.ForwardRefExoticComponent<HTMLMotionProps<SVGPolygonElement> & React.RefAttributes<SVGPolygonElement>>;
    ellipse: React.ForwardRefExoticComponent<HTMLMotionProps<SVGEllipseElement> & React.RefAttributes<SVGEllipseElement>>;
    g: React.ForwardRefExoticComponent<HTMLMotionProps<SVGGElement> & React.RefAttributes<SVGGElement>>;
    text: React.ForwardRefExoticComponent<HTMLMotionProps<SVGTextElement> & React.RefAttributes<SVGTextElement>>;
    defs: React.ForwardRefExoticComponent<HTMLMotionProps<SVGDefsElement> & React.RefAttributes<SVGDefsElement>>;
    clipPath: React.ForwardRefExoticComponent<HTMLMotionProps<SVGClipPathElement> & React.RefAttributes<SVGClipPathElement>>;
    mask: React.ForwardRefExoticComponent<HTMLMotionProps<SVGMaskElement> & React.RefAttributes<SVGMaskElement>>;
    pattern: React.ForwardRefExoticComponent<HTMLMotionProps<SVGPatternElement> & React.RefAttributes<SVGPatternElement>>;
    image: React.ForwardRefExoticComponent<HTMLMotionProps<SVGImageElement> & React.RefAttributes<SVGImageElement>>;
    switch: React.ForwardRefExoticComponent<HTMLMotionProps<SVGSwitchElement> & React.RefAttributes<SVGSwitchElement>>;
    foreignObject: React.ForwardRefExoticComponent<HTMLMotionProps<SVGForeignObjectElement> & React.RefAttributes<SVGForeignObjectElement>>;
    marker: React.ForwardRefExoticComponent<HTMLMotionProps<SVGMarkerElement> & React.RefAttributes<SVGMarkerElement>>;
    symbol: React.ForwardRefExoticComponent<HTMLMotionProps<SVGSymbolElement> & React.RefAttributes<SVGSymbolElement>>;
    use: React.ForwardRefExoticComponent<HTMLMotionProps<SVGUseElement> & React.RefAttributes<SVGUseElement>>;
    animate: React.ForwardRefExoticComponent<HTMLMotionProps<SVGAnimateElement> & React.RefAttributes<SVGAnimateElement>>;
    animateMotion: React.ForwardRefExoticComponent<HTMLMotionProps<SVGAnimateMotionElement> & React.RefAttributes<SVGAnimateMotionElement>>;
    animateTransform: React.ForwardRefExoticComponent<HTMLMotionProps<SVGAnimateTransformElement> & React.RefAttributes<SVGAnimateTransformElement>>;
    mpath: React.ForwardRefExoticComponent<HTMLMotionProps<SVGElement> & React.RefAttributes<SVGElement>>;
    set: React.ForwardRefExoticComponent<HTMLMotionProps<SVGSetElement> & React.RefAttributes<SVGSetElement>>;
  };

  export interface AnimatePresenceProps {
    children?: React.ReactNode;
    initial?: boolean;
    onExitComplete?: () => void;
    exitBeforeEnter?: boolean;
    presenceAffectsLayout?: boolean;
    mode?: 'sync' | 'popLayout' | 'wait';
  }

  export const AnimatePresence: React.FC<AnimatePresenceProps>;

  export interface Variants {
    [key: string]: any;
  }

  export type Variant = string | Variants;
}