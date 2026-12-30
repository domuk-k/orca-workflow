# Flow

[English](README.md) | 한국어

Flow는 Orca에서 여러 코딩 에이전트를 병렬로 실행하고 결과를 Markdown 파일로 모으는 macOS용 플러그인이다.

워크플로는 프로젝트에 두는 JavaScript 파일 하나다. 여러 에이전트를 정해진 순서로 돌리고 결과 파일을 돌려준다. 스크립트의 `agent()` 호출 하나가 Orca 워커 하나가 된다. 엔진은 스크립트를 진행하고, 응답을 JSON Schema로 검사하고, 무엇을 하기 전에 먼저 journal에 적는다. 엔진이 죽어도 패널에서 run을 이어 돌릴 수 있다.

## 화면

<table>
  <tr>
    <td><img src="docs/images/progress.png" width="260" alt="release-notes 워크플로가 도는 중인 Progress 탭. 세 단계가 Codex와 Claude에서 나란히 돌았고 마지막 단계가 도는 중이다"></td>
    <td><img src="docs/images/timeline.png" width="260" alt="같은 run의 Timeline 탭. 단계마다 걸린 시간과 provider 표시가 한 시간 축에 있다"></td>
    <td><img src="docs/images/result.png" width="260" alt="같은 run의 Result 탭. 기록이 있는 곳, 워크스페이스에 넣은 release-notes.md, 에이전트들의 자식 워크스페이스"></td>
  </tr>
</table>

빌드한 패널을 예시 데이터로 브라우저에 그린 화면이다.

## 첫 실행

1. macOS의 Orca 1.4.247 이상에서 **Settings → Plugins**를 열고 **Flow**를 검색한다. 게시자가 [domuk-k](https://github.com/domuk-k/orca-workflow)인지 확인하고 권한을 검토한 뒤 설치한다. 릴리스에는 Bun이 필요 없다.
2. 로컬 프로젝트에서 **Flow → Try an example → release-notes**를 연다. 그대로 **Run test**를 누르면 저장된 응답으로 실행한다. 모델 사용량을 쓰지 않고 프로젝트에 파일을 추가하지도 않는다.
3. **Result**에서 `release-notes.md`를 확인한다. 프로젝트에 복사하려면 **Put into workspace**를 누른다. [코드 리뷰와 자료 비교 예제](examples/workflows)도 같은 방식으로 실행할 수 있다.
4. 직접 만들려면 **Create a workflow → Copy prompt**로 복사한 내용을 코딩 에이전트에게 보낸다. 에이전트가 파일을 저장하면 **Refresh workflows**를 누른다.

**Run live**는 매번 승인을 받으며 사용자의 모델 사용량을 쓴다. 직접 작성한 스크립트의 `exec`와 `fetch`는 **Run test**에서도 실제 명령과 네트워크 요청을 실행한다. 해당 테스트 승인은 같은 워크스페이스에서 스크립트가 바뀔 때까지 기억된다. 실행 전에 스크립트와 입력을 확인한다.

## 소스에서 빌드할 때 필요한 것

- macOS.
- Orca 1.4.247 이상. 매니페스트 `plugin/orca-plugin.json`의 `engines.orca`가 이 최소 버전을 정한다.
- 빌드용 [Bun](https://bun.sh). Bun 1.4.4로 빌드했다.
- `orca` 명령. 빌드가 `orca plugin types`를 부른다. `orca`가 `PATH`에 없으면 `ORCA_CLI_COMMAND`에 그 경로를 넣는다.

## 다른 설치 방법

이 checkout에서 설치하려면 빌드한 뒤 `plugin` 폴더를 설치한다.

```sh
bun install --frozen-lockfile
bun run build
orca plugin install <이 checkout의 경로>/plugin
```

Orca가 플러그인의 권한 승인을 묻는다. 권한은 trusted worker, `workspace:read`, `storage:own`이다. 승인 단계는 [Developing](docs/DEVELOPING.md)에 있다.

릴리스된 버전을 Git에서 설치하려면 이렇게 한다.

```sh
orca plugin install domuk-k/orca-workflow
```

릴리스는 빌드된 파일을 담은 별도의 커밋이라, 이 방법에는 Bun도 빌드도 필요 없다. 릴리스를 내는 방법은 [Releasing the plugin](docs/RELEASE.md)에 있다.

## 첫 워크플로 쓰기

플러그인 워커가 시작할 때 CLI 실행 스크립트를 `~/Library/Application Support/OrcaWorkflow/bin/orca-workflow`에 쓴다. 패널을 한 번 열면 생긴다. 이 저장소의 checkout에서는 `bun src/cli/main.ts`로 같은 명령을 돌릴 수 있다.

1. 프로젝트 루트(`.git`이 있는 폴더)에 아래 내용을 `.odw/workflows/hello.js`로 저장한다.

	```js
	export const meta = {
	  name: "hello",
	  description: "Asks an agent for a short greeting and saves it.",
	  input: {
	    type: "object",
	    properties: { name: { type: "string", description: "Who to greet" } },
	    required: ["name"],
	    additionalProperties: false,
	  },
	};

	phase("Greet");
	const reply = await agent(`Write a one-line greeting for ${args.name}.`, {
	  label: "greet",
	  schema: {
	    type: "object",
	    properties: { line: { type: "string" } },
	    required: ["line"],
	    additionalProperties: false,
	  },
	});

	return { deliverables: [{ filename: "greeting.md", markdown: `# Greeting\n\n${reply.line}\n` }] };
	```

2. 테스트를 `.odw/tests/hello.json`으로 저장한다. 테스트는 에이전트마다 기록된 응답을 주므로 모델을 부르지 않는다.

	```json
	{
	  "workflow": "hello",
	  "cases": [
	    {
	      "name": "greets by name",
	      "args": { "name": "Ada" },
	      "replies": [{ "label": "greet", "reply": { "line": "Hello, Ada." } }],
	      "expect": { "files": { "greeting.md": ["Hello, Ada."] } }
	    }
	  ]
	}
	```

3. 스크립트를 실행하지 않고 검사한다.

	```sh
	"$HOME/Library/Application Support/OrcaWorkflow/bin/orca-workflow" workflow-check .odw/workflows/hello.js
	```

	`No findings.`와 함께, 도중에 죽은 run을 이어 돌릴 수 있는지 알려 준다.

4. 테스트를 돌린다.

	```sh
	"$HOME/Library/Application Support/OrcaWorkflow/bin/orca-workflow" workflow-test .odw/workflows/hello.js --show
	```

	`pass greets by name`, `greeting.md`의 내용, `1 of 1 cases passed.`가 나온다.

5. Orca에서 프로젝트를 열고 **Flow → hello → Run test**를 선택한다. **Result**에서 인사말을 확인한다. 실제 응답을 받으려면 이름을 입력하고 **Run live**를 승인한다. 모델 사용량이 차감된다.

전체 안내는 [Writing a workflow](docs/WRITING-WORKFLOWS.md)다. host 함수(`agent`, `parallel`, `phase`, `log`, `exec`, `fetch`), 테스트 파일 형식, 한도를 다룬다. `orca-workflow workflow-guide`가 같은 안내를 출력하므로 에이전트에게 워크플로를 쓰게 할 수 있다.

## 패널이 보여 주는 것

패널은 Orca에서 포커스된 워크스페이스의 `.odw/workflows/`에 있는 워크플로를 보여 준다. 워크플로에는 화면이 셋 있다.

- **Run**은 `meta.input`으로 입력 양식을 만들고 실제 실행이나 테스트 실행을 시작한다.
- **History**는 그 워크플로의 지난 run을 보여 준다.
- **Flow**는 검사기가 스크립트에서 읽은 phase와 step, 그리고 검사 결과를 보여 준다.

run에도 화면이 셋 있다.

- **Progress**는 phase와 그 안의 step이 진행되는 모습을 보여 준다.
- **Timeline**은 step마다 언제 시작해 얼마나 걸렸는지 보여 준다. step의 상세에는 에이전트, 모델, effort, 토큰 사용량이 나온다.
- **Result**는 스크립트가 돌려준 파일을 보여 준다.

**Put into workspace**는 run의 결과 파일을 워크스페이스의 `.odw/results/<워크플로>-<run id 앞 8자>/`에 복사한다. **Copy path**는 run 기록 폴더의 경로를 복사한다. 엔진이 멈췄다면 **Run remaining steps**가 journal에서 이어 돌린다. 실제 실행의 에이전트는 `wf-<워크플로>-<id 8자>`라는 자식 Orca 워크스페이스에서 일한다. **Clean up**은 그 워크스페이스를 지운다.

## 디스크에 저장되는 곳

| 무엇 | 어디 |
| --- | --- |
| 실행 기록과 결과 파일 | `~/Library/Application Support/OrcaWorkflow/data/research-pilot/workflow-runs/`. 워크스페이스와 워크플로마다 폴더 하나 |
| CLI 실행 스크립트 | `~/Library/Application Support/OrcaWorkflow/bin/orca-workflow` |
| 실제 실행의 에이전트가 쓴 파일 | 자식 Orca 워크스페이스 `wf-<워크플로>-<id 8자>` |
| 워크스페이스에 넣은 결과 파일 | `<워크스페이스>/.odw/results/` |

폴더 이름 `research-pilot`은 이 플러그인의 이전 버전에서 남은 것이다. 그 이름 아래 기록된 run이 계속 보이도록 그대로 둔다. run 폴더에는 journal(`journal.ndjson`), 스크립트 사본(`workflow.js`), 결과 파일(`files/`), 엔진 출력(`engine.log`)이 있다. 이 폴더는 Orca의 플러그인 폴더 밖에 있어서 플러그인을 업데이트해도 남는다.

## 데이터와 삭제 범위

실행 기록에는 입력, 스크립트, 프롬프트, 응답, 결과 파일과 테스트에 사용한 예제 데이터가 포함될 수 있다. 실제 실행은 선택한 모델 제공자에게 요청을 보낸다. Flow는 Orca 워커의 기록에서 모델, 검색어, 방문 URL을 가져오고 해당 Codex·Claude 세션의 로컬 로그에서 토큰 수를 읽는다. 비밀 값을 입력하거나 테스트 파일에 넣지 않는다.

**Clean up**은 자식 워크스페이스와 그 안의 작업 파일을 지운다. 실행 기록, 프로젝트에 복사한 파일, 에이전트 자체 로그는 남는다. 플러그인을 제거해도 실행 기록은 남는다. [삭제 경로와 범위](docs/RELEASE.md)를 확인한 뒤 필요한 결과를 백업한다.

## 소스 구조

| 경로 | 내용 |
| --- | --- |
| `src/workflow/` | 엔진. 스크립트 host, Orca 워커 runner, 재생 runner, 검사기, journal, 실행 저장소 |
| `src/cli/main.ts` | CLI. 플러그인 워커와 run마다 뜨는 엔진 프로세스가 같은 코드를 쓴다 |
| `src/contracts/` | 패널, 워커, 엔진이 함께 쓰는 요청과 응답의 형태 |
| `plugin/src/` | React 패널, Orca 테마 스타일, 플러그인 워커 |
| `plugin/vendor/shadcn/` | 버튼과 텍스트 입력 영역 |
| `scripts/` | 빌드, 릴리스, 패키지 검사, 문서 링크 검사, `dump-replies.ts` |
| `tests/` | 테스트. 가짜 `orca`를 쓰고 모델을 부르지 않는다 |

빌드하면 워커, 패널, CLI가 모두 JavaScript로 `plugin/dist/`에 들어간다. 따로 설치할 실행 파일은 없다. 패널의 요청은 플러그인 워커 안에서 처리된다. run마다 뜨는 엔진은 별도 프로세스이고 Orca에 들어 있는 Node로 돈다.

## 변경 검사하기

```sh
bun run verify
```

빌드, 타입 검사, lint, 문서 링크 검사, 테스트를 차례로 돌린다. 빠른 검사만 하려면 `bun run check`다. 로컬 설치와 실행 중인 Orca에서 확인하는 법은 [Developing](docs/DEVELOPING.md)에 있다.

## 상태와 한계

- 버전은 0.1.3이다. Apple Silicon Mac 한 대에서만 돌려 봤다. Intel Mac은 확인하지 않았다. 저장 경로와 `orca` 찾기가 macOS의 앱 배치를 전제하므로 다른 운영체제는 지원하지 않는다.
- 실제 실행은 여러분의 에이전트 사용량을 쓴다. 스크립트가 따로 정하지 않으면 `agent()` 호출마다 Orca에 설정한 에이전트와 모델로 워커가 뜬다.
- 플러그인은 여러분의 OS 사용자 권한으로 trusted worker를 돌린다. 워크플로의 `exec()`는 여러분의 머신에서 명령을 실행하고 `fetch()`는 네트워크에 닿는다. 둘 다 테스트 실행에서도 실제로 돈다. 돌리기 전에 워크플로를 읽는다.
- run 하나는 에이전트를 모두 합쳐 30개까지, 동시에 8개까지 띄운다.
- 플러그인이 `orca`를 찾지 못하면 실제 실행을 할 수 없다. 패널이 그렇게 알리고 테스트 실행만 허락한다.
- 토큰 수는 에이전트 자체 기록에서 읽으므로 Codex와 Claude만 보여 준다.

## 라이선스

MIT. [LICENSE](LICENSE)를 본다. [shadcn 컴포넌트](plugin/vendor/shadcn/LICENSE)와 [Lobe Icons](plugin/assets/LOBE-ICONS-LICENSE.txt)에는 각각 MIT 라이선스가 적용된다. 패널은 `@lobehub/icons-static-svg`에서 제공자 아이콘 세 개를 가져와 함께 배포한다.

## 문서

문서는 영어로 쓴다.

- [Writing a workflow](docs/WRITING-WORKFLOWS.md): 워크플로를 쓰고 시험하는 안내.
- [Developing](docs/DEVELOPING.md): 검사, 로컬 설치, 실행 중인 Orca에서 확인하기.
- [Releasing the plugin](docs/RELEASE.md): 릴리스 커밋, Git에서 설치하기, 설치 뒤 디스크에 남는 것.
- [Orca CLI observations](docs/orca-cli/README.md): 확인한 버전에서 Orca CLI가 어떻게 동작했는지. 엔진의 주석이 인용한다.
- [Contributing](CONTRIBUTING.md): 준비, 변경이 통과해야 하는 검사, 변경에 담을 것 (영어).
- [AGENTS.md](AGENTS.md): 이 저장소를 고치는 사람과 코딩 에이전트를 위한 규칙.
