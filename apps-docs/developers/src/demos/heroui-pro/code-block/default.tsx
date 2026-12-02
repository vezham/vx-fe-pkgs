// Adapted documented HeroUI Pro example; see ../README.md.
"use client";

import {CodeBlock} from "@vezham/react-pro-v3/code-block";

function CodeHeader({code, language = "typescript"}: {code: string; language?: string}) {
  return (
    <CodeBlock.Header>
      <span className="text-muted text-xs uppercase">{language}</span>
      <CodeBlock.CopyButton code={code} />
    </CodeBlock.Header>
  );
}

export function Default(props: {language?: string; theme?: string}) {
  const code = `function greet(name: string) {
  return \`Hello, \${name}!\`;
}

console.log(greet("HeroUI"));`;

  return (
    <div className="w-[480px]">
      <CodeBlock>
        <CodeHeader code={code} {...props} />
        <CodeBlock.Code code={code} {...props} />
      </CodeBlock>
    </div>
  );
}
