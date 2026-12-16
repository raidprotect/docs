import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Privacy(): ReactNode {
  return (
    <LegalLayout
      title="개인정보 처리방침"
      lastUpdated="최종 업데이트: 2026년 10월 18일"
      description="RaidProtect가 서비스를 제공하는 과정에서 개인 데이터를 어떻게 보호하고 개인정보를 안전하게 지키는지 확인하세요. 상세한 개인정보 처리방침입니다.">
      <section>
        <p>
          본 개인정보 처리방침은 Discord 애플리케이션 <strong>RaidProtect</strong>와 관련 웹사이트가
          제공하는 서비스와 관련하여 개인 데이터를 수집, 이용 및 보호하는 방법을 설명합니다.
        </p>
        <p>
          이러한 서비스를 이용함으로써 귀하는 본 개인정보 처리방침에 기재된 처리 방식에 동의하는
          것으로 간주됩니다. <strong>SAS French Community Agency</strong>(<strong>RaidProtect</strong>)는
          현행 법령, 특히 일반 개인정보 보호법(GDPR)과 프랑스의{' '}
          <strong>정보처리·파일·자유에 관한 법률(loi informatique et libertés)</strong>에 따라
          귀하의 개인정보를 존중하고 보호할 것을 약속합니다.
        </p>
      </section>
      <section>
        <h2>1. 수집하는 데이터</h2>
        <p>
          제공되는 서비스의 운영을 위해, Discord 애플리케이션 <strong>RaidProtect</strong>와
          웹사이트는 다음 범주의 데이터를 수집하고 처리합니다.
        </p>
        <h3>1.1. Discord 애플리케이션이 수집하는 데이터</h3>
        <ul>
          <li>
            <strong>Discord 서버 설정</strong>: <strong>RaidProtect</strong>를 사용하는 서버의 설정에
            관한 정보 (예: 역할, 권한, 설정된 채널).
          </li>
          <li>
            <strong>텍스트 메시지</strong>: 사용자가 보낸 모든 메시지는 관리 서비스의 일환으로
            일시적으로 수집될 수 있습니다.
          </li>
          <li>
            <strong>Discord 이벤트</strong>: 새 멤버의 입장이나 퇴장, 역할 변경, 메시지 삭제 등
            Discord가 전달하는 이벤트.
          </li>
        </ul>
        <h3>1.2. 웹사이트가 수집하는 데이터</h3>
        <ul>
          <li>
            <strong>식별 데이터</strong>: 사용자가 가입하거나 온라인 서비스를 이용할 때 제공하는 정보
            (예: 이메일 주소, Discord 식별자).
          </li>
          <li>
            <strong>탐색 데이터</strong>: IP 주소, 브라우저 유형, 쿠키 등 웹사이트와의 상호작용에 관한
            정보.
          </li>
        </ul>
        <h3>1.3. 웹 애플리케이션이 수집하는 데이터</h3>
        <ul>
          <li>
            <strong>기기 관련 데이터</strong>: 웹 서비스에 접속하는 데 사용한 기기에 관한 정보 (예:
            운영 체제, 브라우저).
          </li>
          <li>
            <strong>사용자 관련 데이터</strong>: 언어 설정, 사용한 Discord 계정, 웹 애플리케이션과의
            상호작용 등 사용자에 관한 정보.
          </li>
        </ul>
      </section>
      <section>
        <h2>2. 처리 목적</h2>
        <p>수집된 데이터는 다음 목적으로만 사용됩니다.</p>
        <ol>
          <li>
            제공되는 서비스의 원활한 운영 (예: Discord 서버 관리, 커뮤니티 관련 이벤트 분석).
          </li>
          <li>최적화되고 개인에게 맞춘 사용자 경험 보장.</li>
          <li>관리자가 정한 규칙을 적용하여 Discord 서버 보호.</li>
          <li>이용 현황 분석을 통한 서비스 유지 및 개선.</li>
          <li>사용자 보호 및 남용, 스팸, 악의적인 행위의 방지.</li>
        </ol>
        <p>데이터는 상업적 목적이나 광고 목적으로 사용되지 않습니다.</p>
      </section>
      <section>
        <h2>3. 데이터 보관</h2>
        <p>
          수집된 개인 데이터는 위에 정의된 목적을 달성하는 데 필요한 기간 동안에만 보관됩니다. 해당
          기간이 지나면 삭제되거나 익명화됩니다.
        </p>
        <ul>
          <li>
            <strong>텍스트 메시지</strong>: 처리를 위해 일시적으로 보관한 후 영구적으로 삭제됩니다.
          </li>
          <li>
            <strong>서버 설정 데이터</strong>: 해당 서버가 <strong>RaidProtect</strong> 서비스를
            이용하는 동안 보관됩니다.
          </li>
          <li>
            <strong>탐색 데이터</strong>: 관련 법령의 규정에 따라 보관됩니다.
          </li>
          <li>
            <strong>기기 및 사용자 관련 데이터</strong>: 웹 애플리케이션과의 마지막 상호작용으로부터
            365일 동안, 또는 사용자가 동의를 철회할 때까지 보관됩니다.
          </li>
        </ul>
      </section>
      <section>
        <h2>4. 데이터 공유</h2>
        <p>
          수집된 데이터는 다음의 경우를 제외하고 <strong>제3자와 절대 공유되지 않습니다</strong>.
        </p>
        <ol>
          <li>
            <strong>기술 파트너</strong>: 서비스 제공에 필요한 파트너 (예: 호스팅 업체 또는 클라우드
            서비스 제공업체).
          </li>
          <li>
            <strong>법적 의무</strong>: 법률, 사법 당국 또는 규제 당국이 데이터의 공개를 요구하는 경우.
          </li>
        </ol>
      </section>
      <section>
        <h2>5. 데이터 보안</h2>
        <p>
          <strong>RaidProtect</strong>는 무단 접근, 분실, 파기 또는 변조로부터 개인 데이터를 보호하는
          데 필요한 모든 기술적, 조직적 조치를 시행합니다. 주요 조치는 다음과 같습니다.
        </p>
        <ul>
          <li>민감한 데이터의 암호화.</li>
          <li>데이터 접근에 대한 엄격한 통제 (인증 및 로그 기록).</li>
          <li>보안이 확보된 서버에서 호스팅되는 인프라.</li>
        </ul>
      </section>
      <section>
        <h2>6. 사용자의 권리</h2>
        <p>GDPR에 따라 사용자는 자신의 개인 데이터에 대해 다음의 권리를 가집니다.</p>
        <ul>
          <li>
            <strong>열람권</strong>: 처리되고 있는 개인 데이터의 사본을 받을 권리.
          </li>
          <li>
            <strong>정정권</strong>: 부정확하거나 불완전한 데이터를 바로잡을 권리.
          </li>
          <li>
            <strong>삭제권</strong>: 일정한 조건에서 데이터의 삭제를 요청할 권리.
          </li>
          <li>
            <strong>처리 제한권</strong>: 자신의 데이터 처리를 제한할 권리.
          </li>
          <li>
            <strong>반대권</strong>: 정당한 사유가 있을 때 자신의 데이터 처리를 거부할 권리.
          </li>
          <li>
            <strong>이동권</strong>: 개인 데이터를 구조화된 형식으로 받을 권리.
          </li>
        </ul>
        <p>
          이러한 권리를 행사하거나 데이터 관리에 관해 문의하려는 사용자는 개인정보 보호 책임자(DPO)에게{' '}
          <a href="mailto:dpo@raidprotect.bot">
            <strong>dpo@raidprotect.bot</strong>
          </a>
          으로 연락할 수 있습니다.
        </p>
      </section>
      <section>
        <h2>7. 개인정보 처리방침의 변경</h2>
        <p>
          본 개인정보 처리방침은 서비스 또는 관련 법령의 변경을 반영하기 위해 언제든지 갱신될 수
          있습니다. 모든 변경 사항은 웹사이트에 게시되며, 필요한 경우 애플리케이션을 통해 안내됩니다.
          방침이 갱신된 후에도 서비스를 계속 이용하는 사용자는 변경 사항에 동의한 것으로 간주됩니다.
        </p>
      </section>
      <section>
        <h2>8. 문의</h2>
        <p>
          당사의 개인정보 처리방침 또는 개인 데이터 보호 방법에 관해 질문이나 우려 사항이 있으시면
          언제든지{' '}
          <a href="mailto:dpo@raidprotect.bot">
            <strong>dpo@raidprotect.bot</strong>
          </a>
          으로 문의해 주세요.
        </p>
      </section>
    </LegalLayout>
  );
}
