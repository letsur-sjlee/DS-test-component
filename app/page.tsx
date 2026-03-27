"use client";

import { useState } from "react";
import {
  SidebarNavigation,
  HeaderNavigation,
  PageHeader,
  Button,
  Table,
  TableHeader,
  TableHeaderRow,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  TableHeaderLabel,
} from "design-system";
import { Cpu, Key, Users, BarChart2, Package, Trash2 } from "lucide-react";

const initialMembers = [
  { id: 1, name: "홍길동 (나)", email: "alex.kim@letsur.ai", role: "admin", lastAccess: "12분 전", joinDate: "2025.12.18", pending: false },
  { id: 2, name: "김민수", email: "sarah.dev@letsur.ai", role: "member", lastAccess: "45분 전", joinDate: "2025.12.22", pending: false },
  { id: 3, name: "이서연", email: "james.tech@letsur.ai", role: "member", lastAccess: "1시간 전", joinDate: "2025.12.28", pending: false },
  { id: 4, name: "박지훈", email: "mia.design@letsur.ai", role: "member", lastAccess: "5시간 전", joinDate: "2026.01.03", pending: false },
  { id: 5, name: "정하늘", email: "noah.product@letsur.ai", role: "admin", lastAccess: "22시간 전", joinDate: "2026.01.10", pending: false },
  { id: 6, name: "최유나", email: "ava.marketing@letsur.ai", role: "member", lastAccess: "하루 전", joinDate: "2026.01.18", pending: false },
  { id: 7, name: "강태오", email: "liam.support@letsur.ai", role: "member", lastAccess: "2일 전", joinDate: "2026.01.22", pending: false },
  { id: 8, name: "초대 수락 대기", email: "emma.data@letsur.ai", role: "member", lastAccess: "-", joinDate: "2026.01.28", pending: true },
  { id: 9, name: "신지우", email: "oliver.analytics@letsur.ai", role: "member", lastAccess: "3일 전", joinDate: "2026.02.01", pending: false },
  { id: 10, name: "황도현", email: "sophia.community@letsur.ai", role: "member", lastAccess: "7일 전", joinDate: "2026.02.08", pending: false },
];

const roleOptions = [
  { value: "admin", label: "Admin", icon: Key },
  { value: "member", label: "Member", icon: Users },
];

export default function MembersPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [members, setMembers] = useState(initialMembers);

  const handleRoleChange = (id: number, value: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, role: value } : m))
    );
  };

  const handleDelete = (id: number) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="flex flex-col h-screen bg-bg-primary">
      <HeaderNavigation
        type="Space"
        spaceName="스페이스 이름"
        spaces={[
          { label: "스페이스 01", value: "s1" },
          { label: "스페이스 02", value: "s2" },
        ]}
        onSpaceSelect={(value) => console.log("space:", value)}
        userName="홍길동"
        userEmail="alex.kim@letsur.ai"
        onProfileSettings={() => {}}
        onLogout={() => {}}
      />

      <div className="flex flex-1 overflow-hidden">
        <SidebarNavigation
          collapsed={collapsed}
          onCollapse={() => setCollapsed((c) => !c)}
        >
          <SidebarNavigation.Section label="상품" showCollapseButton>
            <SidebarNavigation.AppItem icon={Cpu} label="AI 게이트웨이">
              <SidebarNavigation.SubItem icon={Key} label="키 목록" />
              <SidebarNavigation.SubItem icon={Users} label="구성원" />
              <SidebarNavigation.SubItem icon={BarChart2} label="사용량" />
              <SidebarNavigation.SubItem icon={Package} label="에셋" />
            </SidebarNavigation.AppItem>
          </SidebarNavigation.Section>

          <SidebarNavigation.Section label="스페이스 관리">
            <SidebarNavigation.Item icon={Users} label="구성원" current />
          </SidebarNavigation.Section>
        </SidebarNavigation>

        <main className="flex-1 overflow-auto flex flex-col gap-3xl p-3xl">
          <PageHeader
            title="구성원"
            actions={
              <Button hierarchy="primary" size="md">
                구성원 초대
              </Button>
            }
            divider
          />

          <Table>
            <TableHeader>
              <TableHeaderRow>
                <TableHeaderCell>
                  <TableHeaderLabel arrow="selector">이름</TableHeaderLabel>
                </TableHeaderCell>
                <TableHeaderCell>
                  <TableHeaderLabel arrow="selector">이메일</TableHeaderLabel>
                </TableHeaderCell>
                <TableHeaderCell>
                  <TableHeaderLabel arrow="selector">역할</TableHeaderLabel>
                </TableHeaderCell>
                <TableHeaderCell>
                  <TableHeaderLabel arrow="selector">최근 접속</TableHeaderLabel>
                </TableHeaderCell>
                <TableHeaderCell>
                  <TableHeaderLabel arrow="selector">가입일</TableHeaderLabel>
                </TableHeaderCell>
                <TableHeaderCell />
              </TableHeaderRow>
            </TableHeader>

            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id} hoverable>
                  <TableCell
                    type="text"
                    text={member.name}
                    className={member.pending ? "text-text-brand" : undefined}
                  />
                  <TableCell type="text" text={member.email} textClassName="font-normal" />
                  <TableCell
                    type="select"
                    selectOptions={roleOptions}
                    selectValue={member.role}
                    onSelectChange={(value) => handleRoleChange(member.id, value)}
                  />
                  <TableCell type="text" text={member.lastAccess} textClassName="font-normal" />
                  <TableCell type="text" text={member.joinDate} textClassName="font-normal" />
                  <TableCell
                    type="action-icons"
                    actionIcons={[
                      {
                        icon: Trash2,
                        label: "삭제",
                        onClick: () => handleDelete(member.id),
                      },
                    ]}
                  />
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </main>
      </div>
    </div>
  );
}
