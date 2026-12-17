#include<stdio.h>
void main()
{
	char name[100];
	int sub1,sub2,sub3,sub4,sub5,total;
	float percentage;
	
	printf("enter name:");
	scanf("%s",&name);
	
	printf("\n enter subject1 marks:");
	scanf("%d",&sub1);
	printf("\n enter subject2 marks:");
	scanf("%d",&sub2);
	printf("\n enter subject3 marks:");
	scanf("%d",&sub3);
	printf("\n enter subject4 marks:");
	scanf("%d",&sub4);
	printf("\n enter subject5 marks:");
	scanf("%d",&sub5);
	
	total=sub1+sub2+sub3+sub4+sub5;
	printf("\n total is: %d",total);
	
	percentage=total/(500/100);
	printf("\n percentage is: %f",percentage);
	
	printf("\n hii %s your total marks is %d and percentage is %f",name,total,percentage);
}
