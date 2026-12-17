#include<stdio.h>
void main()
{
	char first_name[100],middle_name[100],last_name[100];
	
	printf("enter first name:");
	scanf("%s",&first_name);
	printf("enter middle name:");
	scanf("%s",&middle_name);
	printf("enter last name:");
	scanf("%s",&last_name);
	
	printf("hello my name is %s %s %s",first_name,middle_name,last_name);
	
}
