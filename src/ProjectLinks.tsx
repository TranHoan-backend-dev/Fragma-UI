import { useRef, useState, useEffect } from "react"
import { ArrowUpRight, BookOpen, Star, LockKeyhole, X } from "lucide-react"
import { pieces, parts, themes } from "./catalog"
const author = "https://github.com/minh-kendo25"
const repo = author + "/Fragma-UI"

export function ProjectLinks({ vi }: { vi: boolean }) {
  const [stars, setStars] = useState<number | null>(null)
  useEffect(() => {
    if (location.hostname !== "fragmaui.io.vn" && !location.hostname.endsWith(".vercel.app")) return
    const controller = new AbortController()
    fetch("/api/repository", {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return
        const info = await response.json()
        if (Number.isSafeInteger(info.stars)) setStars(info.stars)
      })
      .catch(() => {}) // A private repository or unavailable API has no public count.
    return () => controller.abort()
  }, [])
  const panel = useRef<HTMLDialogElement>(null)
  const [portrait, setPortrait] = useState(location.protocol !== "file:")
  const [visible, show] = useState(false)
  useEffect(() => {
    if (visible) panel.current?.showModal()
  }, [visible])
  return (
    <div className="projectLinks">
      <button
        className="aboutLink"
        aria-haspopup="dialog"
        aria-label={vi ? "Giới thiệu" : "About"}
        onClick={() => show(true)}
      >
        <BookOpen aria-hidden="true" />
        <span>{vi ? "Giới thiệu" : "About"}</span>
      </button>
      <a
        className="repoLink"
        href={repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          stars !== null ? "GitHub" : vi ? "GitHub · Kho riêng tư" : "GitHub · Private repository"
        }
        title={
          stars !== null
            ? "Fragma UI"
            : vi
              ? "Repo riêng tư, cần quyền truy cập"
              : "Private repository · access required"
        }
      >
        GitHub{" "}
        {stars === null ? (
          <LockKeyhole aria-hidden="true" />
        ) : (
          <>
            <Star aria-hidden="true" />
            {stars}
          </>
        )}
      </a>
      {visible && (
        <dialog
          onClose={() => show(false)}
          ref={panel}
          className="projectInfo"
          aria-labelledby="projectHeading"
          onClick={(e) => {
            if (e.target === e.currentTarget) panel.current?.close()
          }}
        >
          <div className="aboutBody">
            <button
              type="button"
              className="icon closeAbout"
              aria-label={vi ? "Đóng" : "Close"}
              onClick={() => panel.current?.close()}
            >
              <X />
            </button>
            <section>
              <img className="aboutLogo" src="/mark.svg" alt="" />
              <h2 id="projectHeading">{vi ? "Về Fragma UI" : "About Fragma UI"}</h2>
              <p>
                {vi
                  ? "Fragma bắt đầu từ những phần nhỏ của một ứng dụng. Thử kéo thanh điều hướng, mở một tấm thiệp hoặc đổi màu đèn ngay trong thư viện."
                  : "Fragma started with the small details of an app. Drag a dock, unfold a card or switch on the lights right here in the gallery."}
              </p>
              <p>
                {vi
                  ? "Chọn một mẫu để xem trên điện thoại, máy tính bảng và máy tính. Bạn có thể sao chép mã React hoặc prompt AI ngay trên web."
                  : "Open a preview at phone, tablet or desktop size. Copy the React code or take an AI prompt back to your project."}
              </p>
              <dl>
                {[
                  [pieces.length, vi ? "Mẫu React" : "Components"],
                  [Object.keys(parts).length, vi ? "Phần UI" : "UI parts"],
                  [Object.keys(themes).length, vi ? "Chủ đề" : "Themes"],
                ].map(([n, name]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{n}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="authorBox">
              <div className="avatar">
                {portrait ? (
                  <img
                    src="https://avatars.githubusercontent.com/u/67198466?v=4&s=192"
                    referrerPolicy="no-referrer"
                    onError={() => setPortrait(false)}
                    alt=""
                  />
                ) : (
                  "PM"
                )}
              </div>
              <small>{vi ? "Tác giả và người duy trì" : "Creator & maintainer"}</small>
              <h3>Pham Hoang Bao Minh</h3>
              <a href={author} target="_blank" rel="noopener noreferrer">
                @minh-kendo25
              </a>
              <div className="authorLinks">
                <a href="https://theoceandev.com/" target="_blank" rel="noopener noreferrer">
                  The Ocean Dev <ArrowUpRight />
                </a>
                <a href={author} target="_blank" rel="noopener noreferrer">
                  {vi ? "Hồ sơ GitHub" : "GitHub profile"}
                </a>
              </div>
              <a href={repo} target="_blank" rel="noopener noreferrer" className="repoNote">
                {stars !== null ? (
                  <>
                    <Star />
                    Fragma-UI · {stars}
                  </>
                ) : (
                  <>
                    <LockKeyhole />
                    {vi ? "Fragma-UI · Repo riêng tư" : "Fragma-UI · Private repository"}
                  </>
                )}
              </a>
            </section>
          </div>
        </dialog>
      )}
    </div>
  )
}
