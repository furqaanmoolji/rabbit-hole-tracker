"use client";


import React from "react";
import ReactFlow, { Background, Controls, Edge, Node } from "reactflow";
import "reactflow/dist/style.css";


type CuriosityGraphProps = {
    chain : {text:string}[];

};


export default function CuriosityGraph({chain}: CuriosityGraphProps ) {
    const nodes: Node[] = chain.map((item, index) => ({
        id: String(index),
        data: {label: item.text},
        position : {x: index * 250, y:0},

    }));


    const edges: Edge[] = chain.slice(1).map((_, index) => ({
        id: 'e${index}-${index + 1}',
        source: String(index),
        target: String(index +1),

    }));

    return (
        <div style={{ height: 400 }}>
          <ReactFlow nodes={nodes} edges={edges} fitView>
            <Background />
            <Controls />
          </ReactFlow>
        </div>
      );





}
