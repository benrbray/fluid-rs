import './style.css'
import { get_matrix, GameState } from "@lib/main"
import type { Component } from 'solid-js';
import { Index, render } from "solid-js/web";


namespace VectorField {
  export type Props = {
    nrows: number,
    ncols: number,
    data: Float64Array
  }
}

const VectorField: Component<VectorField.Props> = (props) => {
  const dataArray = () => {
    return Array.from(props.data);
  };

  const step = 10;
  const width = step * props.ncols;
  const height = step * props.nrows;

  const arrow_scale = step / 3;
  const margin = 10;

  return <svg viewBox={`${-margin} ${-margin} ${width+margin} ${height+margin}`} style="width: 40em">
    <defs>
      {/* A marker to be used as an arrowhead */}
      <marker
        id="arrow"
        viewBox="-5 -5 15 10"
        refX="5"
        // refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse">
        <path d="M0 0-5-3-5-5 10 0-5 5-5 3z" />
      </marker>
    </defs>
    <Index each={dataArray()}>
    {(d,i) => {
      const x = step * (Math.floor(i / props.nrows))
      const y = step * (i % props.nrows);
      const vx = d();
      const vy = arrow_scale;
      return <line x1={`${x-vx}`} y1={`${y-vy}`}
                   x2={`${x+vx}`} y2={`${y+vy}`}
                   stroke="black" stroke-width="0.8"
                   marker-end="url(#arrow)" />;
    }}
    </Index>
  </svg>
}

const AnimatedVectorField = () => {
  const nrows = 25;
  const ncols = 25;

  const game_state = new GameState(nrows, ncols);

  const data = () => {
    return game_state.get_vector_field();
  }

  return <div>
    <VectorField nrows={nrows} ncols={ncols} data={data()} />
  </div>
}

render(() => {
  return <div>
    Hello
    <AnimatedVectorField />
  </div>
}, document.getElementById("app")!)