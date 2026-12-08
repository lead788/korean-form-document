export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface FillFormDocumentInput {
	/** 서식 키. 아래 200종 표 또는 `/rest/form_list` 에서 고릅니다. */
	form: string;
	/** 자유 문장. 최대 20,000자. `라벨: 값` 형태가 아니어도 전화·주소·금액·날짜를 형식으로 인식합니다. */
	text?: string;
	/** 정형 필드. 같은 키는 `text` 보다 `data` 가 우선합니다. */
	data?: unknown;
	/** `pdf`(기본)·`docx`·`hwpx`·`rtf`·`html`·`md`·`txt`·`json`·`xlsx` */
	format?: string;
	/** 서명 그림. `data:image/png` 또는 `data:image/jpeg` 의 base64 data URL, 300KB 이하. 서명란에 그대로 들어갑니다. */
	signature_image?: string;
	/** 도장·직인 그림. `signature_image` 와 같은 형식·크기 제한입니다. */
	stamp_image?: string;
}
/** 서식 자동 작성 */
export function fillFormDocument(input: FillFormDocumentInput, options?: ApickOptions): Promise<ApickResponse>;

export interface AiFillFormInput {
	/** 서식 키. /rest/form_list에서 지원 서식을 확인합니다. */
	form: string;
	/** 작성할 상황과 확인된 사실. 최대 3,000자입니다. */
	text: string;
	/** 이미 정한 항목의 값. 해당 서식의 필드 키를 사용하며 직접 지정한 값을 유지합니다. */
	data?: unknown;
}
/** 서식 AI 채우기 */
export function aiFillForm(input: AiFillFormInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	fillFormDocument(input: FillFormDocumentInput, options?: ApickOptions): Promise<ApickResponse>;
	aiFillForm(input: AiFillFormInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof fillFormDocument;
export default main;
