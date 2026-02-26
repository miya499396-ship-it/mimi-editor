import ModalBase from "./ModalBase";
import {
  Columns,
  MessageCircle,
  Settings,
  Info,
  ChevronDown,
  ChevronUp,
  Pencil,
  Lightbulb,
  Download,
  Repeat,
} from "lucide-react";

type Props = {
  onClose: () => void;
};

function GuideModal({ onClose }: Props) {
  return (
    <ModalBase
      onClose={onClose}
      rightActions={[
        { label: "閉じる", onClick: onClose },
      ]}
    >
      <h2>ガイド</h2>

      <h3>アイコン一覧</h3>
      <table className="guide-table">
        <tbody>
          <tr>
            <td><Columns size={18} className="icon-menu" /></td>
            <td>画面分割切替</td>
            <td>分割表示 ⇄ 単一表示</td>
          </tr>
          <tr>
            <td><MessageCircle size={18} className="icon-menu" /></td>
            <td>指示文設定</td>
            <td>プロンプト編集</td>
          </tr>
          <tr>
            <td><Settings size={18} className="icon-menu" /></td>
            <td>全体設定</td>
            <td>テーマ・保存設定など</td>
          </tr>
          <tr>
            <td><Info size={18} className="icon-menu" /></td>
            <td>ガイド表示</td>
            <td>本画面</td>
          </tr>
          <tr>
            <td><ChevronDown size={18} className="icon-editor" /></td>
            <td>メタ情報を開く</td>
            <td>タイトル・進捗表示</td>
          </tr>
          <tr>
            <td><ChevronUp size={18} className="icon-editor" /></td>
            <td>メタ情報を閉じる</td>
            <td>メタ情報を隠す</td>
          </tr>
          <tr>
            <td><Pencil size={18} className="icon-editor" /></td>
            <td>本文用プロンプト</td>
            <td>プロンプトコピー</td>
          </tr>
          <tr>
            <td><Lightbulb size={18} className="icon-editor" /></td>
            <td>プロットプロンプト</td>
            <td>プロンプトコピー</td>
          </tr>
          <tr>
            <td><Download size={18} className="icon-editor" /></td>
            <td>テキスト出力</td>
            <td>TXT形式で保存</td>
          </tr>
          <tr>
            <td><Repeat size={18} className="icon-editor" /></td>
            <td>エディタ切替</td>
            <td>本文 ⇄ プロット（単一表示時）</td>
          </tr>
        </tbody>
      </table>

      <h3>ショートカット</h3>
      <table className="guide-table">
        <tbody>
          <tr>
            <td></td>
            <td>Ctrl + S</td>
            <td>保存</td>
          </tr>
          <tr>
            <td></td>
            <td>Ctrl + Enter</td>
            <td>出力（フォーカス中エディタ）</td>
          </tr>
          <tr>
            <td></td>
            <td>Esc</td>
            <td>モーダルを閉じる</td>
          </tr>
          <tr>
            <td></td>
            <td>Fn + F11</td>
            <td>ブラウザ全画面表示</td>
          </tr>
        </tbody>
      </table>

      <p style={{ marginTop: "12px", fontSize: "12px" }}>
        ※ Macでは Ctrl の代わりに ⌘ を使用します。
      </p>
    </ModalBase>
  );
}

export default GuideModal;